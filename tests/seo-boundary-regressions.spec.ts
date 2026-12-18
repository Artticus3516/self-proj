import { expect, test } from '@playwright/test';

test.describe('Contact API Boundary & Security/LLM Manifest Regressions', () => {
  test('POST /api/contact enforces input validation and returns clean 400 JSON errors', async ({
    request,
  }) => {
    const malformed = await request.post('/api/contact', {
      headers: { 'Content-Type': 'application/json' },
      data: '{invalid-json',
    });
    expect(malformed.status()).toBe(400);
    expect(await malformed.json()).toMatchObject({ ok: false });

    const emptyBody = await request.post('/api/contact', { data: {} });
    expect(emptyBody.status()).toBe(400);
    expect(await emptyBody.json()).toMatchObject({ ok: false });

    const badEmail = await request.post('/api/contact', {
      data: {
        name: 'Acme Bistro',
        email: 'not-an-email',
        archReq: 'Figit Table (QR Ordering Demo)',
        scale: 'Single Venue / MVP Launch',
        message: 'Interested in 20 dining tables.',
      },
    });
    expect(badEmail.status()).toBe(400);
    expect(await badEmail.json()).toMatchObject({ ok: false });

    const missingScale = await request.post('/api/contact', {
      data: {
        name: 'Acme Bistro',
        email: 'chef@acme.example',
        archReq: 'Figit Table (QR Ordering Demo)',
        scale: '',
        message: 'Interested in 20 dining tables.',
      },
    });
    expect(missingScale.status()).toBe(400);
    expect(await missingScale.json()).toMatchObject({ ok: false });

    const shortMessage = await request.post('/api/contact', {
      data: {
        name: 'Acme Bistro',
        email: 'chef@acme.example',
        archReq: 'Figit Table (QR Ordering Demo)',
        scale: 'Single Venue / MVP Launch',
        message: 'hi',
      },
    });
    expect(shortMessage.status()).toBe(400);
    expect(await shortMessage.json()).toMatchObject({ ok: false });

    const oversizedMessage = await request.post('/api/contact', {
      data: {
        name: 'Acme Bistro',
        email: 'chef@acme.example',
        archReq: 'Figit Table (QR Ordering Demo)',
        scale: 'Single Venue / MVP Launch',
        message: 'x'.repeat(5001),
      },
    });
    expect(oversizedMessage.status()).toBe(400);
    expect(await oversizedMessage.json()).toMatchObject({ ok: false });
  });

  test('HTML responses include Strict-Transport-Security header alongside CSP', async ({
    request,
  }) => {
    for (const path of ['/', '/figit-table', '/services', '/contact']) {
      const res = await request.get(path);
      expect(res.status(), `${path} status`).toBe(200);
      const hsts = res.headers()['strict-transport-security'] || '';
      expect(hsts, `${path} Strict-Transport-Security`).toContain('max-age=31536000');
    }
  });

  test('/llms.txt satisfies llms_txt_checker structure (H1, blockquote, >=3 sections, >=18 links)', async ({
    request,
  }) => {
    const res = await request.get('/llms.txt');
    expect(res.status()).toBe(200);
    const lines = (await res.text()).trim().split(/\r?\n/);

    expect(lines[0].startsWith('# ')).toBe(true);
    const blockquotes = lines.filter((l) => l.trim().startsWith('> '));
    expect(blockquotes.length).toBeGreaterThanOrEqual(1);
    expect(blockquotes.join(' ').length).toBeGreaterThan(50);

    const sections = lines.filter((l) => l.trim().startsWith('## '));
    expect(sections.length).toBeGreaterThanOrEqual(3);

    const links = lines.filter((l) => /^-\s*\[[^\]]+\]\([^)]+\)/.test(l.trim()));
    expect(links.length).toBeGreaterThanOrEqual(18);
  });
});

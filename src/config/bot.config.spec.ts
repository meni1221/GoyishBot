import { CONFIG } from './bot.config';

describe('CONFIG', () => {
  it('has sane scheduling defaults', () => {
    expect(CONFIG.EARLY_SEND_TIME).toMatch(/^\d{2}:\d{2}$/);
    expect(CONFIG.SHABBAT_PROTECTION_TIME).toMatch(/^\d{2}:\d{2}$/);
    expect(CONFIG.PORT).toBeGreaterThan(0);
  });

  it('points at Hebcal for zmanim and Omer data', () => {
    expect(CONFIG.API_ENDPOINTS.ZMANIM).toContain('hebcal.com');
    expect(CONFIG.API_ENDPOINTS.OMER_DATA).toContain('hebcal.com');
  });

  it('keeps media assets under assets/', () => {
    expect(CONFIG.PATHS.ASSETS_OMER).toContain('assets');
    expect(CONFIG.PATHS.ASSETS_MIZMOR).toContain('assets');
  });
});

import { getPageCanonical, resolvePage } from './pagination';

const PAGE_SIZE = 6;

describe('resolvePage', () => {
  it('returns the requested page when it exists', () => {
    expect(resolvePage('2', 12, PAGE_SIZE)).toEqual({ page: 2, totalPages: 2 });
  });

  it.each([undefined, '', 'abc', '0', '-3'])('falls back to page 1 for %p', (rawPage) => {
    expect(resolvePage(rawPage, 12, PAGE_SIZE).page).toBe(1);
  });

  it('clamps a page past the end to the last one', () => {
    expect(resolvePage('99', 13, PAGE_SIZE)).toEqual({ page: 3, totalPages: 3 });
  });

  it('drops the fraction of a decimal page', () => {
    expect(resolvePage('2.7', 13, PAGE_SIZE).page).toBe(2);
  });

  it('stays on page 1 for an empty list', () => {
    expect(resolvePage('4', 0, PAGE_SIZE)).toEqual({ page: 1, totalPages: 0 });
  });
});

describe('getPageCanonical', () => {
  it('uses the bare path for the first page', () => {
    expect(getPageCanonical('/posts', 1)).toBe('/posts');
  });

  it('keeps the page number for later pages', () => {
    expect(getPageCanonical('/posts', 2)).toBe('/posts?page=2');
  });
});

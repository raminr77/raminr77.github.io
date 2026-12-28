import { act, fireEvent, render } from '@testing-library/react';

import { ProgressBar } from './index';

let mockPathname = '/list';
let mockSearchParams = new URLSearchParams();

jest.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
  useSearchParams: () => mockSearchParams
}));

const SETTLE_TIME_MS = 1000;
const NEXT_PAGE_URL = '/list?page=2';

function settle(): void {
  act(() => {
    jest.advanceTimersByTime(SETTLE_TIME_MS);
  });
}

describe('<ProgressBar />', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockPathname = '/list';
    mockSearchParams = new URLSearchParams();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('finishes when only the query string changes', () => {
    const page = (
      <>
        <ProgressBar />
        <a href={NEXT_PAGE_URL}>Page 2</a>
      </>
    );
    const { container, getByText, rerender } = render(page);
    const bar = container.firstElementChild;
    settle();
    expect(bar).toHaveClass('opacity-0');

    const link = getByText('Page 2');
    link.addEventListener('click', (clickEvent) => clickEvent.preventDefault());
    fireEvent.click(link);
    expect(bar).toHaveClass('opacity-100');

    mockSearchParams = new URLSearchParams('page=2');
    rerender(
      <>
        <ProgressBar />
        <a href={NEXT_PAGE_URL}>Page 2</a>
      </>
    );
    settle();
    expect(bar).toHaveClass('opacity-0');
  });
});

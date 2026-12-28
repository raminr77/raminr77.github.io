import { render, screen } from '@testing-library/react';

import { ContentContainer } from './index';

describe('<ContentContainer />', () => {
  it('renders children inside a <main> landmark', () => {
    render(
      <ContentContainer>
        <p data-testid="child">child content</p>
      </ContentContainer>
    );

    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('shows its content on the first paint instead of fading it in', () => {
    const { container } = render(
      <ContentContainer>
        <span />
      </ContentContainer>
    );

    const inner = container.querySelector('main > div');
    expect(inner?.className).not.toContain('animate__');
  });

  it('forwards className to the inner wrapper', () => {
    const { container } = render(
      <ContentContainer className="extra-class">
        <span />
      </ContentContainer>
    );

    const inner = container.querySelector('main > div');
    expect(inner?.className).toContain('extra-class');
  });
});

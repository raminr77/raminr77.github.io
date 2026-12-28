'use client';

import { type MouseEvent, useRef, useState } from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { sendGTMEvent } from '@next/third-parties/google';
import { clsx } from 'clsx';

import { BurgerMenu } from '@/layout/components/burger-menu';
import { ToggleThemeButton } from '@/shared/components';
import { GTM_EVENTS, MENU_ITEM_ROUTES, ROUTES } from '@/shared/constants';
import { animator } from '@/shared/helpers';
import { getStaggerDelay } from '@/shared/helpers/stagger-delay';

const UNDERLINE_OFFSET_PX = 10;

interface UnderlineState {
  top: number;
  left: number;
  width: number;
  isVisible: boolean;
  shouldSlide: boolean;
}

const HIDDEN_UNDERLINE: UnderlineState = {
  top: 0,
  left: 0,
  width: 0,
  isVisible: false,
  shouldSlide: false
};

export function Header() {
  const pathname: string = usePathname();
  const underlineRef = useRef<HTMLLIElement | null>(null);
  const [underline, setUnderline] = useState<UnderlineState>(HIDDEN_UNDERLINE);

  const handleItemHover = ({ currentTarget }: MouseEvent<HTMLLIElement>): void => {
    const { offsetTop, offsetLeft, offsetWidth, offsetHeight } = currentTarget;
    // While any of the line is still on screen it slides. Once fully faded out it
    // appears in place, so it never flies in from the last hovered item.
    const isOnScreen =
      !!underlineRef.current &&
      Number(getComputedStyle(underlineRef.current).opacity) > 0;

    setUnderline({
      isVisible: true,
      left: offsetLeft,
      width: offsetWidth,
      shouldSlide: isOnScreen,
      top: offsetTop + offsetHeight + UNDERLINE_OFFSET_PX
    });
  };

  const handleMenuLeave = (): void => {
    setUnderline((current) => ({ ...current, isVisible: false }));
  };

  return (
    <header
      className={clsx(
        'fixed top-0 z-50 flex w-full items-center justify-center pt-5 md:pt-10 lg:pt-16',
        {
          'backdrop-blur-sm': pathname !== ROUTES.HOME
        }
      )}
    >
      <nav className="flex w-11/12 flex-row-reverse items-center justify-between p-3">
        <BurgerMenu />
        <ul
          onMouseLeave={handleMenuLeave}
          className="relative flex w-full items-center justify-center gap-2 text-xl max-md:hidden"
        >
          {MENU_ITEM_ROUTES.map(({ id, title, url }, index: number) => (
            <li
              key={`${title}-${id}-desktop`}
              onMouseEnter={handleItemHover}
              style={{ animationDelay: `${getStaggerDelay(index)}s` }}
              className={animator({ name: 'fadeIn', speed: 'slow' })}
            >
              <Link
                prefetch
                href={url}
                onClick={() => sendGTMEvent(GTM_EVENTS.MENU(title))}
                className="bg-transparent px-4 py-3 whitespace-nowrap"
              >
                {title}
              </Link>
            </li>
          ))}
          <li
            key="theme-toggle-desktop"
            className={clsx('ml-4', animator({ name: 'fadeIn' }))}
          >
            <ToggleThemeButton />
          </li>
          <li
            aria-hidden
            ref={underlineRef}
            data-testid="nav-underline"
            className={clsx(
              'pointer-events-none absolute left-0 top-0 h-0.5 w-px origin-left bg-orange-500 duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
              underline.shouldSlide
                ? 'transition-[transform,opacity]'
                : 'transition-opacity',
              underline.isVisible ? 'opacity-100' : 'opacity-0'
            )}
            style={{
              transform: `translate(${underline.left}px, ${underline.top}px) scaleX(${underline.width})`
            }}
          />
        </ul>
      </nav>
    </header>
  );
}

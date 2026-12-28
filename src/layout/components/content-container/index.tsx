import { ReactNode } from 'react';

import { clsx } from 'clsx';

interface ContentContainerProps {
  children: ReactNode;
  className?: string;
}

export function ContentContainer({ children, className }: ContentContainerProps) {
  return (
    <main className="flex w-full justify-center overflow-hidden p-5 pb-16 pt-32 md:pt-40">
      <div className={clsx('w-11/12 max-w-screen-lg', className)}>{children}</div>
    </main>
  );
}

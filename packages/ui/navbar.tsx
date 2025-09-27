import * as React from 'react';
import { cn } from './lib/utils';
import { Button } from './button';

export interface NavbarProps extends React.HTMLAttributes<HTMLElement> {
  logo?: React.ReactNode;
  children?: React.ReactNode;
}

const Navbar = React.forwardRef<HTMLElement, NavbarProps>(
  ({ className, logo, children, ...props }, ref) => {
    return (
      <nav
        ref={ref}
        className={cn(
          'border-b border-neutral-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-neutral-800 dark:bg-neutral-950/95 dark:supports-[backdrop-filter]:bg-neutral-950/60',
          className
        )}
        {...props}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-8">
            {logo || (
              <div className="text-xl font-bold text-brand-500">bettr-ai</div>
            )}
            {children}
          </div>

          <div className="flex items-center space-x-4">
            <NavLink href="/docs">Docs</NavLink>
            <NavLink href="/about">About</NavLink>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </nav>
    );
  }
);
Navbar.displayName = 'Navbar';

interface NavLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const NavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  ({ className, href, children, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          'text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100',
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }
);
NavLink.displayName = 'NavLink';

export { Navbar, NavLink };
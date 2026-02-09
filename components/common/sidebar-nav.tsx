'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Compass, Heart, Home, Search, Settings, User } from 'lucide-react';
import MobileNav from '@/components/common/mobile-nav';

export const navItems = [
  { icon: Home, label: '홈', href: '/' },
  { icon: Search, label: '검색', href: '/search' },
  { icon: Compass, label: '탐색', href: '/explore' },
  { icon: Heart, label: '알림', href: '/notifications' },
  { icon: User, label: '프로필', href: '/profile' },
];

// const categories = [
//   { icon: ImageIcon, label: '이미지', count: 128 },
//   { icon: ImageIcon, label: '음원', count: 56 },
//   { icon: ImageIcon, label: '영상', count: 34 },
// ];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Header */}
      <MobileNav />

      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-[72px] flex-col border-r border-border bg-sidebar md:flex lg:w-[244px]">
        {/* Logo */}
        <div className="flex h-[72px] items-center px-4 lg:px-6">
          <Link href="/" className="flex items-center gap-2">
            {/*<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">*/}
            {/*  <span className="font-serif text-lg font-bold text-primary-foreground">*/}
            {/*    S*/}
            {/*  </span>*/}
            {/*</div>*/}
            <span className="hidden text-xl font-semibold tracking-tight text-foreground lg:block">
              Sync
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-2 py-4 lg:px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-center gap-4 rounded-lg px-3 py-3 text-sm font-medium transition-all hover:bg-secondary',
                  isActive
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon
                  className={cn(
                    'h-6 w-6 shrink-0 transition-transform group-hover:scale-105',
                    isActive && 'text-primary'
                  )}
                />
                <span className="hidden lg:block">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Categories */}
        {/*<div className="border-t border-border px-2 py-4 lg:px-3">*/}
        {/*  <span className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:block">*/}
        {/*    카테고리*/}
        {/*  </span>*/}
        {/*  <div className="space-y-1">*/}
        {/*    {categories.map((category) => {*/}
        {/*      const Icon = category.icon;*/}
        {/*      return (*/}
        {/*        <button*/}
        {/*          key={category.label}*/}
        {/*          className="group flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"*/}
        {/*        >*/}
        {/*          <Icon className="h-5 w-5 shrink-0 transition-transform group-hover:scale-105" />*/}
        {/*          <span className="hidden flex-1 text-left lg:block">*/}
        {/*            {category.label}*/}
        {/*          </span>*/}
        {/*          <span className="hidden rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground lg:block">*/}
        {/*            {category.count}*/}
        {/*          </span>*/}
        {/*        </button>*/}
        {/*      );*/}
        {/*    })}*/}
        {/*  </div>*/}
        {/*</div>*/}

        {/* Settings */}
        <div className="border-t border-border p-2 lg:p-3">
          <Link
            href="/settings"
            className="group flex items-center gap-4 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
          >
            <Settings className="h-6 w-6 shrink-0 transition-transform group-hover:scale-105" />
            <span className="hidden lg:block">설정</span>
          </Link>
        </div>
      </aside>

      {/* Bottom Navigation for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-border bg-sidebar md:hidden">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center gap-1 p-2 text-xs',
                isActive ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}

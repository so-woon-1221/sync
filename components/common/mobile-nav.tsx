import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Menu, Settings, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { navItems } from '@/components/common/sidebar-nav';
import { usePathname } from 'next/navigation';

const MobileNav = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-sidebar px-4 md:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <span className="font-serif text-lg font-bold text-primary-foreground">
              S
            </span>
          </div>
          <span className="font-serif text-lg font-semibold tracking-tight text-foreground">
            Sync
          </span>
        </Link>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </Button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          'fixed right-0 top-14 z-50 h-[calc(100vh-56px)] w-64 transform border-l border-border bg-sidebar transition-transform duration-200 ease-in-out md:hidden',
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'group flex items-center gap-4 rounded-lg px-3 py-3 text-sm font-medium transition-all hover:bg-secondary',
                  isActive
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Icon
                  className={cn('h-5 w-5 shrink-0', isActive && 'text-primary')}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Categories */}
        {/*<div className="border-t border-border px-3 py-4">*/}
        {/*  <span className="mb-3 block px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">*/}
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
        {/*          <Icon className="h-5 w-5 shrink-0" />*/}
        {/*          <span className="flex-1 text-left">{category.label}</span>*/}
        {/*          <span className="rounded-full bg-muted px-2 py-0.5 text-xs">*/}
        {/*            {category.count}*/}
        {/*          </span>*/}
        {/*        </button>*/}
        {/*      );*/}
        {/*    })}*/}
        {/*  </div>*/}
        {/*</div>*/}

        {/* Settings */}
        <div className="border-t border-border p-3">
          <Link
            href="/settings"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-4 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
          >
            <Settings className="h-5 w-5 shrink-0" />
            <span>설정</span>
          </Link>
        </div>
      </aside>
    </>
  );
};

export default MobileNav;

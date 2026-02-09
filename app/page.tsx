'use client';

// import { SidebarNav } from '@/components/sidebar-nav';
// import { FeedGrid, type PostType } from '@/components/feed-grid';
// import { RightPanel } from '@/components/right-panel';

import { SidebarNav } from '@/components/common/sidebar-nav';

export default function HomePage() {
  // const [filter, setFilter] = useState<PostType | 'all'>('all');

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <SidebarNav />

      {/* Main Content */}
      <main className="pb-20 pt-14 md:ml-18 md:pb-0 md:pt-0 lg:ml-61">
        <div className="mx-auto flex max-w-300 flex-col gap-6 px-4 py-6 xl:flex-row">
          {/* Feed Section */}
          <div className="flex-1">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-foreground">탐색</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                아티스트들의 최신 작품을 확인하세요
              </p>
            </div>

            {/* Mobile Filter */}
            {/*<div className="mb-4 flex gap-2 overflow-x-auto pb-2 xl:hidden">*/}
            {/*  {(['all', 'image', 'audio', 'video'] as const).map((type) => (*/}
            {/*    <button*/}
            {/*      key={type}*/}
            {/*      onClick={() => setFilter(type)}*/}
            {/*      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${*/}
            {/*        filter === type*/}
            {/*          ? 'bg-primary text-primary-foreground'*/}
            {/*          : 'bg-secondary text-secondary-foreground'*/}
            {/*      }`}*/}
            {/*    >*/}
            {/*      {type === 'all'*/}
            {/*        ? '전체'*/}
            {/*        : type === 'image'*/}
            {/*          ? '이미지'*/}
            {/*          : type === 'audio'*/}
            {/*            ? '음원'*/}
            {/*            : '영상'}*/}
            {/*    </button>*/}
            {/*  ))}*/}
            {/*</div>*/}

            {/* Grid Feed */}
            {/*<FeedGrid filter={filter} />*/}
          </div>

          {/* Right Panel - Desktop Only */}
          <div className="hidden xl:block">
            {/*<RightPanel currentFilter={filter} onFilterChange={setFilter} />*/}
          </div>
        </div>
      </main>
    </div>
  );
}

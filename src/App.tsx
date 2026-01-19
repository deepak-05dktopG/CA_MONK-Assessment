import { useState } from 'react';
import { BlogList } from './features/blogs/BlogList';
import { BlogDetail } from './features/blogs/BlogDetail';

function App() {
  const [selectedBlogId, setSelectedBlogId] = useState<string | null>(null);

  return (
    <div className="h-screen w-full bg-background flex overflow-hidden">
      {/* Left Panel - Blog List */}
      <aside className="w-full md:w-[400px] lg:w-[450px] flex-shrink-0 h-full">
        <BlogList
          selectedId={selectedBlogId}
          onSelect={setSelectedBlogId}
        />
      </aside>

      {/* Right Panel - Blog Detail */}
      <main className="flex-1 h-full hidden md:block bg-background">
        <BlogDetail id={selectedBlogId} />
      </main>

      {/* Mobile Detail View Overlay (optional, or just stack) */}
      {selectedBlogId && (
        <div className="md:hidden fixed inset-0 z-50 bg-background">
          <div className="p-4 border-b flex items-center">
            <button
              onClick={() => setSelectedBlogId(null)}
              className="text-sm font-medium text-primary"
            >
              ← Back to list
            </button>
          </div>
          <div className="h-[calc(100vh-60px)] overflow-y-auto">
            <BlogDetail id={selectedBlogId} />
          </div>
        </div>
      )}
    </div>
  )
}

export default App

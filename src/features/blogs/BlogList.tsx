import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getBlogs } from '../../api/blogs';
import { BlogCard, BlogCardSkeleton } from './BlogCard';
import { Plus } from 'lucide-react';
import { CreateBlogDialog } from './CreateBlogDialog';

interface BlogListProps {
    selectedId: string | null;
    onSelect: (id: string) => void;
}

export const BlogList = ({ selectedId, onSelect }: BlogListProps) => {
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ['blogs'],
        queryFn: getBlogs,
    });

    const [search, setSearch] = useState('');
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    const filteredBlogs = blogs?.filter(blog =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.category.some(c => c.toLowerCase().includes(search.toLowerCase()))
    );

    if (error) return <div className="p-4 text-red-500">Error loading blogs</div>;

    return (
        <div className="flex flex-col h-full border-r bg-muted/10">
            <div className="p-4 border-b space-y-4 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold tracking-tight">Blog Posts</h1>
                    <button
                        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 w-10 bg-primary text-primary-foreground hover:bg-primary/90"
                        onClick={() => setIsCreateOpen(true)}
                    >
                        <Plus className="h-4 w-4" />
                    </button>
                </div>
                <input
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Search blogs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => <BlogCardSkeleton key={i} />)
                ) : filteredBlogs?.length === 0 ? (
                    <div className="text-center text-muted-foreground py-10">
                        No blogs found
                    </div>
                ) : (
                    filteredBlogs?.map((blog) => (
                        <BlogCard
                            key={blog.id}
                            blog={blog}
                            isActive={selectedId === blog.id}
                            onClick={() => onSelect(blog.id)}
                        />
                    ))
                )}
            </div>
            <CreateBlogDialog open={isCreateOpen} onOpenChange={setIsCreateOpen} />
        </div>
    );
};

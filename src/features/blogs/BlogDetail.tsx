import { useQuery } from '@tanstack/react-query';
import { getBlogById } from '../../api/blogs';
import { Calendar, Tag } from 'lucide-react';

interface BlogDetailProps {
    id: string | null;
}

export const BlogDetail = ({ id }: BlogDetailProps) => {
    const { data: blog, isLoading, error } = useQuery({
        queryKey: ['blog', id],
        queryFn: () => getBlogById(id!),
        enabled: !!id,
    });

    if (!id) {
        return (
            <div className="flex h-full items-center justify-center text-muted-foreground">
                Select a blog to view details
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="p-8 max-w-3xl mx-auto w-full space-y-6">
                <div className="animate-pulse rounded-md bg-muted h-[300px] w-full" />
                <div className="animate-pulse rounded-md bg-muted h-10 w-3/4" />
                <div className="flex gap-4">
                    <div className="animate-pulse rounded-md bg-muted h-6 w-20" />
                    <div className="animate-pulse rounded-md bg-muted h-6 w-20" />
                </div>
                <div className="space-y-4">
                    <div className="animate-pulse rounded-md bg-muted h-4 w-full" />
                    <div className="animate-pulse rounded-md bg-muted h-4 w-full" />
                    <div className="animate-pulse rounded-md bg-muted h-4 w-5/6" />
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return <div className="p-8 text-center text-red-500">Error loading blog details</div>;
    }

    return (
        <div className="h-full overflow-y-auto">
            <div className="max-w-4xl mx-auto p-6 md:p-10 space-y-8">
                <div className="rounded-xl overflow-hidden border bg-muted w-full aspect-video relative shadow-sm">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105 duration-700"
                        onError={(e) => {
                            // Fallback image if link is broken
                            (e.target as HTMLImageElement).src = 'https://placehold.co/800x400?text=No+Image';
                        }}
                    />
                </div>

                <div className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                            {blog.category.map(cat => (
                                <span key={cat} className="inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                                    <Tag className="w-3 h-3 mr-1" />
                                    {cat}
                                </span>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                            {blog.title}
                        </h1>
                        <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4 mr-2" />
                            {new Date(blog.date).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                    </div>

                    <div className="prose prose-zinc dark:prose-invert max-w-none">
                        <p className="text-lg text-muted-foreground leading-relaxed border-l-4 border-primary/20 pl-4 italic">
                            {blog.description}
                        </p>
                        <div className="mt-8 whitespace-pre-wrap leading-relaxed text-foreground/90">
                            {blog.content}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

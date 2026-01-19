import type { Blog } from "../../api/blogs";
import { cn } from "../../lib/utils";

interface BlogCardProps {
    blog: Blog;
    isActive: boolean;
    onClick: () => void;
}

export const BlogCard = ({ blog, isActive, onClick }: BlogCardProps) => {
    return (
        <div
            className={cn(
                "rounded-xl border shadow text-card-foreground p-0 overflow-hidden",
                "cursor-pointer transition-all hover:bg-accent/50",
                isActive ? "border-primary bg-accent" : "bg-card"
            )}
            onClick={onClick}
        >
            <div className="flex flex-col space-y-1.5 p-4 pb-2">
                <div className="flex gap-2 mb-2 flex-wrap">
                    {blog.category.map((cat) => (
                        <span key={cat} className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary uppercase">
                            {cat}
                        </span>
                    ))}
                </div>
                <h3 className="font-semibold leading-none tracking-tight text-lg">{blog.title}</h3>
                <p className="text-muted-foreground line-clamp-2 text-xs mt-1">
                    {blog.description}
                </p>
            </div>
            <div className="flex items-center p-4 pt-0 text-[10px] text-muted-foreground justify-between">
                <span>{new Date(blog.date).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

export const BlogCardSkeleton = () => {
    return (
        <div className="rounded-xl border bg-card text-card-foreground shadow h-32">
            <div className="flex flex-col space-y-1.5 p-4">
                <div className="h-4 w-20 bg-muted rounded mb-2 animate-pulse" />
                <div className="h-5 w-3/4 bg-muted rounded mb-2 animate-pulse" />
                <div className="h-3 w-full bg-muted rounded animate-pulse" />
            </div>
        </div>
    )
}

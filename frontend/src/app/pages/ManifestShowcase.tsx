import { BlogPostList } from "@/components/blog-post-list"
import { ProgressSteps } from "@/components/progress-steps"
import { Skeleton } from "@/components/ui/skeleton"
import { StatusBadge } from "@/components/status-badge"

export default function ManifestShowcase() {
    return (
        <div className="container mx-auto py-8 space-y-12">

            <section>
                <h2 className="text-2xl font-bold mb-4">Status Badges</h2>
                <div className="flex gap-4">
                    <StatusBadge status="success" label="Success" />
                    <StatusBadge status="warning" label="Warning" />
                    <StatusBadge status="error" label="Error" />
                    <StatusBadge status="neutral" label="Neutral" />
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Progress Steps</h2>
                <div className="p-6 border rounded-lg bg-background">
                    <ProgressSteps
                        steps={[
                            { id: '1', label: 'Step 1', status: 'completed' },
                            { id: '2', label: 'Step 2', status: 'current' },
                            { id: '3', label: 'Step 3', status: 'pending' },
                        ]}
                    />
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Skeleton Loading</h2>
                <div className="space-y-4 max-w-md">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <Skeleton className="h-4 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Blog Post List</h2>
                <BlogPostList />
            </section>

        </div>
    )
}

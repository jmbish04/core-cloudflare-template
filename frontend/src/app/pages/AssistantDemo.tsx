import React, { useMemo } from 'react';
import { AssistantRuntimeProvider } from '@assistant-ui/react';
import { useChatRuntime, AssistantChatTransport } from '@assistant-ui/react-ai-sdk';
import { Thread } from "@/components/assistant-ui/thread";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function AssistantDemo() {
    // Demo of Persistent Chat Integration
    // In a real app, 'threadId' would be dynamic or loaded from URL/Database
    const threadId = "demo-persistent-thread-001";

    const transport = useMemo(() => new AssistantChatTransport({
        api: '/api/chat',
        body: {
            config: {
                agent: 'orchestrator',
                model: 'gemini-1.5-flash',
                persistence: true, // Flag to backend to use D1
                threadId: threadId
            }
        },
    }), [threadId]);

    const runtime = useChatRuntime({ transport });

    return (
        <AssistantRuntimeProvider runtime={runtime}>
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12 border-b px-4">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <Breadcrumb>
                        <BreadcrumbList>
                            <BreadcrumbItem className="hidden md:block">
                                <BreadcrumbLink href="/agent-lab">Agent Lab</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" />
                            <BreadcrumbItem>
                                <BreadcrumbPage>Assistant Demo</BreadcrumbPage>
                            </BreadcrumbItem>
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </header>
            <div className="flex flex-1 flex-col gap-4 p-4 h-[calc(100vh-4rem)]">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-xl bg-muted/50 p-6">
                        <h2 className="text-lg font-semibold mb-2">Persistent Chat Integration</h2>
                        <p className="text-sm text-muted-foreground mb-4">
                            This interface demonstrates the `assistant-ui` SDK integrated with a persistent backend.
                            Messages sent here are stored in D1 linked to <code>threadId: {threadId}</code>.
                        </p>
                        <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                            <li><strong>Runtime:</strong> @assistant-ui/react-ai-sdk</li>
                            <li><strong>Model:</strong> Gemini 1.5 Flash</li>
                            <li><strong>Storage:</strong> Cloudflare D1 (via Prisma)</li>
                        </ul>
                    </div>
                    <div className="rounded-xl bg-muted/50 p-6 flex items-center justify-center border-dashed border-2">
                        <span className="text-muted-foreground text-sm italic">Context / Visualization Area</span>
                    </div>
                </div>

                <div className="flex-1 rounded-xl border bg-background shadow-sm overflow-hidden min-h-0">
                    <Thread />
                </div>
            </div>
        </AssistantRuntimeProvider>
    );
}

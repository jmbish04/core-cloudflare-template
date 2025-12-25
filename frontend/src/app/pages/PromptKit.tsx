"use client"

import {
    ChatContainerContent,
    ChatContainerRoot,
} from "@/components/ui/chat-container"
import {
    Message,
    MessageAction,
    MessageActions,
    MessageContent,
} from "@/components/ui/message"
import {
    PromptInput,
    PromptInputAction,
    PromptInputActions,
    PromptInputTextarea,
} from "@/components/ui/prompt-input"
import { ScrollButton } from "@/components/ui/scroll-button"
import { Button } from "@/components/ui/button"
import { ModelSelector } from "@/components/ai/ModelSelector"
import { useChat } from "@ai-sdk/react"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import {
    ArrowUp,
    Copy,
    Globe,
    Mic,
    MoreHorizontal,
    Pencil,
    Plus,
    PlusIcon,
    Search,
    ThumbsDown,
    ThumbsUp,
    Trash,
} from "lucide-react"
import { useRef, useState } from "react"

// Initial conversation history
const conversationHistory = [
    {
        period: "Today",
        conversations: [
            {
                id: "t1",
                title: "Project roadmap discussion",
                lastMessage:
                    "Let's prioritize the authentication features for the next sprint.",
                timestamp: new Date().setHours(new Date().getHours() - 2),
            },
            {
                id: "t2",
                title: "API Documentation Review",
                lastMessage:
                    "The endpoint descriptions need more detail about rate limiting.",
                timestamp: new Date().setHours(new Date().getHours() - 5),
            },
            {
                id: "t3",
                title: "Frontend Bug Analysis",
                lastMessage:
                    "I found the issue - we need to handle the null state in the user profile component.",
                timestamp: new Date().setHours(new Date().getHours() - 8),
            },
        ],
    },
    {
        period: "Yesterday",
        conversations: [
            {
                id: "y1",
                title: "Database Schema Design",
                lastMessage:
                    "Let's add indexes to improve query performance on these tables.",
                timestamp: new Date().setDate(new Date().getDate() - 1),
            },
            {
                id: "y2",
                title: "Performance Optimization",
                lastMessage:
                    "The lazy loading implementation reduced initial load time by 40%.",
                timestamp: new Date().setDate(new Date().getDate() - 1),
            },
        ],
    },
    {
        period: "Last 7 days",
        conversations: [
            {
                id: "w1",
                title: "Authentication Flow",
                lastMessage: "We should implement the OAuth2 flow with refresh tokens.",
                timestamp: new Date().setDate(new Date().getDate() - 3),
            },
            {
                id: "w2",
                title: "Component Library",
                lastMessage:
                    "These new UI components follow the design system guidelines perfectly.",
                timestamp: new Date().setDate(new Date().getDate() - 5),
            },
            {
                id: "w3",
                title: "UI/UX Feedback",
                lastMessage:
                    "The navigation redesign received positive feedback from the test group.",
                timestamp: new Date().setDate(new Date().getDate() - 6),
            },
        ],
    },
    {
        period: "Last month",
        conversations: [
            {
                id: "m1",
                title: "Initial Project Setup",
                lastMessage:
                    "All the development environments are now configured consistently.",
                timestamp: new Date().setDate(new Date().getDate() - 15),
            },
        ],
    },
]

// Initial chat messages
// const initialMessages = ... (Removed mock data)

function ChatSidebar() {
    return (
        <Sidebar>
            <SidebarHeader className="flex flex-row items-center justify-between gap-2 px-2 py-4">
                <div className="flex flex-row items-center gap-2 px-2">
                    <div className="bg-primary/10 size-8 rounded-md"></div>
                    <div className="text-md font-base text-primary tracking-tight">
                        zola.chat
                    </div>
                </div>
                <Button variant="ghost" className="size-8">
                    <Search className="size-4" />
                </Button>
            </SidebarHeader>
            <SidebarContent className="pt-4">
                <div className="px-4">
                    <Button
                        variant="outline"
                        className="mb-4 flex w-full items-center gap-2"
                    >
                        <PlusIcon className="size-4" />
                        <span>New Chat</span>
                    </Button>
                </div>
                {conversationHistory.map((group) => (
                    <SidebarGroup key={group.period}>
                        <SidebarGroupLabel>{group.period}</SidebarGroupLabel>
                        <SidebarMenu>
                            {group.conversations.map((conversation) => (
                                <SidebarMenuButton key={conversation.id}>
                                    <span>{conversation.title}</span>
                                </SidebarMenuButton>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                ))}
            </SidebarContent>
        </Sidebar>
    )
}

function ChatContent() {
    const [selectedAgent, setSelectedAgent] = useState("orchestrator")
    const [selectedModel, setSelectedModel] = useState("gemini-1.5-pro")

    const { messages = [], input = "", setInput, append, isLoading } = useChat({
        api: "/api/chat",
        body: {
            config: {
                agent: selectedAgent,
                model: selectedModel
            }
        }
    } as any) as any // Cast return value to any to fix missing properties like setInput/append due to type inference issues

    const chatContainerRef = useRef<HTMLDivElement>(null)

    const handleSubmit = () => {
        if (!input.trim()) return
        append({ role: "user", content: input })
        setInput("")
    }

    return (
        <main className="flex h-screen flex-col overflow-hidden">
            <header className="bg-background z-10 flex h-16 w-full shrink-0 items-center justify-between gap-2 border-b px-4">
                <div className="flex items-center gap-2">
                    <SidebarTrigger className="-ml-1" />
                    <div className="text-foreground">Project roadmap discussion</div>
                </div>
                <ModelSelector
                    selectedAgent={selectedAgent}
                    onAgentChange={setSelectedAgent}
                    selectedModel={selectedModel}
                    onModelChange={setSelectedModel}
                />
            </header>

            <div ref={chatContainerRef} className="relative flex-1 overflow-y-auto">
                <ChatContainerRoot className="h-full">
                    <ChatContainerContent className="space-y-0 px-5 py-12">
                        {messages.map((message: any, index: number) => {
                            const isAssistant = message.role === "assistant"
                            const isLastMessage = index === messages.length - 1

                            return (
                                <Message
                                    key={message.id}
                                    className={cn(
                                        "mx-auto flex w-full max-w-3xl flex-col gap-2 px-6",
                                        isAssistant ? "items-start" : "items-end"
                                    )}
                                >
                                    {isAssistant ? (
                                        <div className="group flex w-full flex-col gap-0">
                                            <MessageContent
                                                className="text-foreground prose flex-1 rounded-lg bg-transparent p-0"
                                                markdown
                                            >
                                                {message.content}
                                            </MessageContent>
                                            <MessageActions
                                                className={cn(
                                                    "-ml-2.5 flex gap-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100",
                                                    isLastMessage && "opacity-100"
                                                )}
                                            >
                                                <MessageAction tooltip="Copy" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <Copy />
                                                    </Button>
                                                </MessageAction>
                                                <MessageAction tooltip="Upvote" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <ThumbsUp />
                                                    </Button>
                                                </MessageAction>
                                                <MessageAction tooltip="Downvote" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <ThumbsDown />
                                                    </Button>
                                                </MessageAction>
                                            </MessageActions>
                                        </div>
                                    ) : (
                                        <div className="group flex flex-col items-end gap-1">
                                            {/* Fixed lime green styling: changed bg-muted text-primary to bg-primary text-primary-foreground (standard sent message style) */}
                                            <MessageContent className="bg-primary text-primary-foreground max-w-[85%] rounded-3xl px-5 py-2.5 sm:max-w-[75%]">
                                                {message.content}
                                            </MessageContent>
                                            <MessageActions
                                                className={cn(
                                                    "flex gap-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                                                )}
                                            >
                                                <MessageAction tooltip="Edit" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <Pencil />
                                                    </Button>
                                                </MessageAction>
                                                <MessageAction tooltip="Delete" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <Trash />
                                                    </Button>
                                                </MessageAction>
                                                <MessageAction tooltip="Copy" delayDuration={100}>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="rounded-full"
                                                    >
                                                        <Copy />
                                                    </Button>
                                                </MessageAction>
                                            </MessageActions>
                                        </div>
                                    )}
                                </Message>
                            )
                        })}
                    </ChatContainerContent>
                    <div className="absolute bottom-4 left-1/2 flex w-full max-w-3xl -translate-x-1/2 justify-end px-5">
                        <ScrollButton className="shadow-sm" />
                    </div>
                </ChatContainerRoot>
            </div>

            <div className="bg-background z-10 shrink-0 px-3 pb-3 md:px-5 md:pb-5">
                <div className="mx-auto max-w-3xl">
                    <PromptInput
                        isLoading={isLoading}
                        value={input}
                        onValueChange={setInput}
                        onSubmit={handleSubmit}
                        className="border-input bg-popover relative z-10 w-full rounded-3xl border p-0 pt-1 shadow-xs"
                    >
                        <div className="flex flex-col">
                            <PromptInputTextarea
                                placeholder="Ask anything"
                                className="min-h-[44px] pt-3 pl-4 text-base leading-[1.3] sm:text-base md:text-base"
                            />

                            <PromptInputActions className="mt-5 flex w-full items-center justify-between gap-2 px-3 pb-3">
                                <div className="flex items-center gap-2">
                                    <PromptInputAction tooltip="Add a new action">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="size-9 rounded-full"
                                        >
                                            <Plus size={18} />
                                        </Button>
                                    </PromptInputAction>

                                    <PromptInputAction tooltip="Search">
                                        <Button variant="outline" className="rounded-full">
                                            <Globe size={18} />
                                            Search
                                        </Button>
                                    </PromptInputAction>

                                    <PromptInputAction tooltip="More actions">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="size-9 rounded-full"
                                        >
                                            <MoreHorizontal size={18} />
                                        </Button>
                                    </PromptInputAction>
                                </div>
                                <div className="flex items-center gap-2">
                                    <PromptInputAction tooltip="Voice input">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            className="size-9 rounded-full"
                                        >
                                            <Mic size={18} />
                                        </Button>
                                    </PromptInputAction>

                                    <Button
                                        size="icon"
                                        disabled={!input.trim() || isLoading}
                                        onClick={handleSubmit}
                                        className="size-9 rounded-full"
                                    >
                                        {!isLoading ? (
                                            <ArrowUp size={18} />
                                        ) : (
                                            <span className="size-3 rounded-xs bg-white" />
                                        )}
                                    </Button>
                                </div>
                            </PromptInputActions>
                        </div>
                    </PromptInput>
                </div>
            </div>
        </main>
    )
}

const PromptKit = () => {
    return (
        <SidebarProvider>
            <ChatSidebar />
            <SidebarInset>
                <ChatContent />
            </SidebarInset>
        </SidebarProvider>
    )
}

export { PromptKit }

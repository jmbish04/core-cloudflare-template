import { ChatConversation } from "@/components/chat-conversation"
import { QuickReply } from "@/components/quick-reply"

export default function ManifestChat() {
    return (
        <div className="container mx-auto py-8 space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-6">Manifest Chat Conversation</h1>
                <div className="border rounded-lg p-4 bg-background">
                    <ChatConversation />
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-4">Quick Replies</h2>
                <h2 className="text-2xl font-bold mb-4">Quick Replies</h2>
                <div className="flex flex-wrap gap-2">
                    <QuickReply
                        replies={[
                            { id: '1', label: 'Tell me more' },
                            { id: '2', label: 'Show details' }
                        ]}
                        onSelectReply={(reply) => console.log(reply.label)}
                    />
                </div>
            </div>
        </div>
    )
}

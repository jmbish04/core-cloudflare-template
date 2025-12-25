import React, { useState } from 'react';
// import { useThread } from '@assistant-ui/react'; // Assuming usage of assistant-ui if available, or custom
import { GenUIRegistry, GenUIContent } from '@/components/ai/registry';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Terminal, Bot, Cpu, Database, Globe, LayoutTemplate, MessageSquare, FileEdit } from 'lucide-react';
import { PlateEditor } from '@/components/editor/plate-editor';
import { ModelSelector } from '@/components/ai/ModelSelector';

// Mock Data for UI dev
const MOCK_THREADS = [
    { id: '1', title: 'Analyze Cloudflare Logs', date: '2023-10-27' },
    { id: '2', title: 'Generate React Components', date: '2023-10-26' },
];

const MOCK_LOGS = [
    { id: '1', level: 'INFO', agent: 'Orchestrator', message: 'Received task: Analyze Request Logs', timestamp: '10:00:01' },
    { id: '2', level: 'INFO', agent: 'Orchestrator', message: 'Delegating to RAG Agent', timestamp: '10:00:02' },
    { id: '3', level: 'DEBUG', agent: 'RAG', message: 'Querying Vectorize index...', timestamp: '10:00:03' },
];

export const AgentLab = () => {
    const [selectedAgent, setSelectedAgent] = useState("orchestrator");
    const [selectedModel, setSelectedModel] = useState("gemini-1.5-pro");
    const [activeTab, setActiveTab] = useState("chat");
    const [logsOpen, setLogsOpen] = useState(true);

    // Mock GenUI State
    const [genUIContent, setGenUIContent] = useState<GenUIContent | null>(null);

    return (
        <div className="flex h-screen w-full bg-background text-foreground overflow-hidden">
            {/* Left Sidebar: Thread History */}
            <div className="w-64 border-r bg-muted/20 flex flex-col">
                <div className="p-4 border-b flex items-center gap-2">
                    <Bot className="h-6 w-6" />
                    <span className="font-bold text-lg">AgentLab</span>
                </div>
                <ScrollArea className="flex-1">
                    <div className="p-4 space-y-4">
                        <div className="text-sm font-semibold text-muted-foreground">History</div>
                        {MOCK_THREADS.map(thread => (
                            <Button key={thread.id} variant="ghost" className="w-full justify-start text-left truncate">
                                {thread.title}
                            </Button>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Bar */}
                <header className="h-14 border-b flex items-center px-4 justify-between bg-muted/10">
                    <div className="flex items-center gap-4">
                        <ModelSelector
                            selectedAgent={selectedAgent}
                            onAgentChange={setSelectedAgent}
                            selectedModel={selectedModel}
                            onModelChange={setSelectedModel}
                        />
                    </div>
                    <div>
                        <Button variant="outline" size="sm" onClick={() => setLogsOpen(!logsOpen)}>
                            {logsOpen ? 'Hide Logs' : 'Show Logs'}
                        </Button>
                    </div>
                </header>

                {/* Workspace Split */}
                <div className="flex-1 flex overflow-hidden">
                    {/* Main Workspace Area */}
                    <div className="flex-1 flex flex-col p-4 max-w-4xl mx-auto w-full">
                        <Tabs defaultValue="chat" className="flex-1 flex flex-col">
                            <div className="flex items-center justify-between mb-2">
                                <TabsList>
                                    <TabsTrigger value="chat" className="flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4" /> Chat
                                    </TabsTrigger>
                                    <TabsTrigger value="editor" className="flex items-center gap-2">
                                        <FileEdit className="w-4 h-4" /> Editor
                                    </TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="chat" className="flex-1 flex flex-col m-0 data-[state=active]:flex">
                                <Card className="flex-1 flex flex-col border-none shadow-none bg-transparent">
                                    <div className="flex-1 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-lg mb-4">
                                        Chat Interface Placeholder (Integration with assistant-ui pending)
                                    </div>

                                    <div className="flex gap-2">
                                        <Button onClick={() => setGenUIContent({
                                            type: 'chart',
                                            title: 'Resource Usage',
                                            xKey: 'time',
                                            yKey: 'value',
                                            data: [{ time: '10:00', value: 10 }, { time: '10:05', value: 25 }, { time: '10:10', value: 15 }]
                                        })}>
                                            Simulate Chart
                                        </Button>
                                    </div>
                                </Card>
                            </TabsContent>

                            <TabsContent value="editor" className="flex-1 flex flex-col m-0 data-[state=active]:flex overflow-hidden">
                                <Card className="flex-1 flex flex-col border shadow-sm overflow-hidden">
                                    <PlateEditor />
                                </Card>
                            </TabsContent>
                        </Tabs>
                    </div>

                    {/* Right Canvas (Artifacts & GenUI) */}
                    <div className="w-[400px] border-l bg-muted/10 flex flex-col">
                        <Tabs defaultValue="artifacts" className="flex-1 flex flex-col">
                            <div className="px-4 pt-2 border-b">
                                <TabsList className="w-full justify-start">
                                    <TabsTrigger value="artifacts">Artifacts</TabsTrigger>
                                    <TabsTrigger value="genui">Canvas</TabsTrigger>
                                </TabsList>
                            </div>

                            <TabsContent value="artifacts" className="flex-1 p-4 m-0 overflow-auto">
                                <div className="text-sm text-muted-foreground text-center mt-10">
                                    No active artifacts selected.
                                </div>
                            </TabsContent>

                            <TabsContent value="genui" className="flex-1 p-4 m-0 overflow-auto">
                                {genUIContent ? (
                                    <GenUIRegistry content={genUIContent} />
                                ) : (
                                    <div className="text-sm text-muted-foreground text-center mt-10">
                                        Agent has not generated any UI components yet.
                                    </div>
                                )}
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>

                {/* Bottom Logs Drawer */}
                {logsOpen && (
                    <div className="h-48 border-t bg-black text-xs font-mono flex flex-col">
                        <div className="px-4 py-1 border-b bg-muted/20 font-bold flex justify-between">
                            <span>Real-Time Logs</span>
                            <span className="text-green-500 flex items-center gap-1">• Live</span>
                        </div>
                        <ScrollArea className="flex-1 p-2">
                            {MOCK_LOGS.map(log => (
                                <div key={log.id} className="mb-1">
                                    <span className="text-muted-foreground">[{log.timestamp}]</span>
                                    <span className={`mx-2 font-bold ${log.level === 'ERROR' ? 'text-red-500' : 'text-blue-500'}`}>[{log.level}]</span>
                                    <span className="text-yellow-500 mr-2">[{log.agent}]</span>
                                    <span>{log.message}</span>
                                </div>
                            ))}
                        </ScrollArea>
                    </div>
                )}
            </div>
        </div>
    );
};

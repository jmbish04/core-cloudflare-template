import React, { useState, useMemo } from 'react';
import { AssistantRuntimeProvider } from '@assistant-ui/react';
import { useChatRuntime, AssistantChatTransport } from '@assistant-ui/react-ai-sdk';
import ChatInterface from '../components/ai/ChatInterface';
import ReasoningPanel from '../components/ai/ReasoningPanel';
import { ModelSelector } from '@/components/ai/ModelSelector';

const Chat = () => {
  const [selectedAgent, setSelectedAgent] = useState("orchestrator");
  const [selectedModel, setSelectedModel] = useState("gemini-1.5-pro");

  const transport = useMemo(() => new AssistantChatTransport({
    api: '/api/chat',
    body: {
      config: {
        agent: selectedAgent,
        model: selectedModel
      }
    },
  }), [selectedAgent, selectedModel]);

  const runtime = useChatRuntime({ transport });

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <div className="h-screen overflow-hidden bg-background text-foreground flex flex-col">
        {/* Header with Model/Agent Selector */}
        <header className="h-14 border-b flex items-center justify-between px-4 bg-muted/10 shrink-0">
          <div className="font-semibold">AI Chat</div>
          <ModelSelector
            selectedAgent={selectedAgent}
            onAgentChange={setSelectedAgent}
            selectedModel={selectedModel}
            onModelChange={setSelectedModel}
          />
        </header>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-1/2 h-full">
            <ChatInterface />
          </div>
          <div className="w-1/2 h-full border-l border-border">
            <ReasoningPanel />
          </div>
        </div>
      </div>
    </AssistantRuntimeProvider>
  );
};

export default Chat;
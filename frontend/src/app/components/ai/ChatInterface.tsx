import React from 'react';
import { Thread } from '@/components/assistant-ui/thread';

const ChatInterface = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto p-4">
        <Thread />
      </div>
    </div>
  );
};

export default ChatInterface;

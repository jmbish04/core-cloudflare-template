import React from 'react';
import { useThread } from '@assistant-ui/react';

const ReasoningPanel = () => {
  const thread = useThread();

  return (
    <div className="h-full p-4 overflow-y-auto">
      <h2 className="text-xl font-bold mb-4">Reasoning Panel</h2>
      <pre className="whitespace-pre-wrap">
        {JSON.stringify(thread, null, 2)}
      </pre>
    </div>
  );
};

export default ReasoningPanel;

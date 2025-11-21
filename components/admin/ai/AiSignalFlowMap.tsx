import React from 'react';
import AiSignalNode from "./AiSignalNode";
import AiSignalConnector from "./AiSignalConnector";

export default function AiSignalFlowMap({ flow }: { flow: { node: { label: string; type: 'input' | 'transform' | 'output' }}[] }) {
  return (
    <div className="bg-[#0E0F12] border border-cold-steel rounded-xl p-6">
      <p className="text-white font-medium mb-4">AI Signal Flow</p>

      <div className="flex flex-col items-center space-y-0">
        {flow.map((item, idx) => (
          <React.Fragment key={idx}>
            <AiSignalNode node={item.node} />
            {idx < flow.length - 1 && <AiSignalConnector />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

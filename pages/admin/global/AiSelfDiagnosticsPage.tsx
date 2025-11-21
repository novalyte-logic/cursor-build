import React from 'react';
import AiSystemCheckTile from "../../../components/admin/global/AiSystemCheckTile";

export default function AiSelfDiagnosticsPage() {
  return (
    <div className="p-8">
      <h1 className="text-white text-xl font-semibold mb-6">AI Self Diagnostics</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AiSystemCheckTile label="Self-Check Status" status="OK" />
        <AiSystemCheckTile label="Bias Profile" status="Low" />
        <AiSystemCheckTile label="Prediction Quality" status="High" />
      </div>
    </div>
  );
}

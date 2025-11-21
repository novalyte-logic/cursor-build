import React from 'react';

export interface DataTableProps {
  columns: string[];
  rows: Array<Record<string, any>>;
}

export const DataTable: React.FC<DataTableProps> = ({ columns, rows }) => {
  return (
    <div className="bg-obsidian-smoke rounded-xl border border-cold-steel overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.15)]">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left" role="table">
          <thead className="bg-deep-graphite text-xs text-text-secondary uppercase tracking-wider">
            <tr role="row">
              {columns.map((col) => (
                <th key={col} scope="col" className="px-6 py-3 font-medium" role="columnheader">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr 
                key={rowIndex} 
                className="border-b border-cold-steel last:border-b-0 hover:bg-[#1A1A1F] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue min-h-[52px]"
                tabIndex={0}
                role="row"
              >
                {columns.map((col, colIndex) => (
                  <td key={`${rowIndex}-${colIndex}`} className="px-6 py-4 text-base text-text-white whitespace-nowrap" role="cell">
                    {row[col]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
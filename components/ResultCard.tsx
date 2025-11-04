
import React from 'react';
import type { PhoneRecord } from '../types';

interface ResultCardProps {
  record: PhoneRecord;
  index: number;
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const ResultCard: React.FC<ResultCardProps> = ({ record, index }) => {
  return (
    <div className="border border-white/10 rounded-xl bg-white/5 p-5 transition-transform hover:-translate-y-1 hover:bg-white/10">
      <h3 className="text-lg font-bold text-teal-300 mb-2">
        {`${index + 1}. ${record.name || 'Unknown'}`}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-sm">
        {Object.entries(record).map(([key, value]) => (
          <div key={key}>
            <b className="text-teal-300/80">{capitalize(key)}:</b> <span className="text-slate-200">{String(value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

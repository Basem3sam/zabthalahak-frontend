import React from 'react';
import { statusConfig } from '../../utils/statusMappings';

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || {
    text: status,
    color: 'bg-gray-500/20 text-gray-400',
  };
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${config.color}`}
    >
      {config.text}
    </span>
  );
}

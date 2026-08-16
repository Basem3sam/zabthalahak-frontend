import React from 'react';

export default function PrintLine() {
  return (
    <div className="relative h-[2px] w-full bg-surface-2 overflow-hidden">
      <div className="absolute inset-y-0 right-0 bg-accent animate-drawLine"></div>
    </div>
  );
}

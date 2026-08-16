import React from 'react';
import { useFetch } from '../../hooks/useFetch';

export default function AuditLog() {
  const { data: logs, loading } = useFetch('auditLogs');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-black">
        سجل التدقيق (Audit Log)
      </h1>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-start min-w-[700px]">
          <thead className="border-b border-border text-text-muted text-sm">
            <tr>
              <th className="p-5 font-bold">القائم بالفعل</th>
              <th className="p-5 font-bold">الإجراء</th>
              <th className="p-5 font-bold">الكيان</th>
              <th className="p-5 font-bold">التفاصيل</th>
              <th className="p-5 font-bold">التوقيت</th>
            </tr>
          </thead>
          <tbody>
            {logs?.map((log) => (
              <tr
                key={log.id}
                className="border-b border-border hover:bg-surface-2/50 transition-colors"
              >
                <td className="p-5 font-medium">{log.actor}</td>
                <td className="p-5 text-accent font-bold">{log.action}</td>
                <td className="p-5 font-mono text-text-muted" dir="ltr">
                  {log.entity} ({log.entityId})
                </td>
                <td className="p-5 text-text-muted text-sm">{log.details}</td>
                <td className="p-5 text-text-muted text-sm" dir="ltr">
                  {log.timestamp}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

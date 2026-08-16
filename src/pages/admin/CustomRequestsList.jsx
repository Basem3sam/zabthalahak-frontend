import React from 'react';
import { Link } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import StatusBadge from '../../components/common/StatusBadge';

export default function CustomRequestsList() {
  const { data: requests, loading } = useFetch('customRequests');

  if (loading) return <p className="text-text-muted">جاري التحميل...</p>;

  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-black">الطلبات المخصصة</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requests?.map((req) => (
          <Link
            to={`/admin/custom-requests/${req.id}`}
            key={req.id}
            className="card card-hover group flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="font-bold text-lg group-hover:text-accent transition-colors">
                  {req.title}
                </h3>
                <p className="text-text-muted text-sm">{req.customer.name}</p>
              </div>
              <StatusBadge status={req.status} />
            </div>
            <div className="text-text-muted text-sm font-mono flex justify-between border-t border-border pt-3 mt-auto">
              <span>{req.id}</span>
              <span>{req.date}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

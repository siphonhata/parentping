'use client';

import { SMSNotification } from '@/lib/types';

interface NotificationLogProps {
  notifications: SMSNotification[];
}

export default function NotificationLog({ notifications }: NotificationLogProps) {
  if (notifications.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
        <div className="text-gray-300 text-5xl mb-4">📱</div>
        <p className="text-gray-500 text-lg font-medium">No SMS notifications sent</p>
        <p className="text-gray-400 text-sm mt-1">
          When a student is marked absent, their parent/guardian will be automatically notified via SMS.
        </p>
      </div>
    );
  }

  const sentCount = notifications.filter(n => n.status === 'sent').length;
  const failedCount = notifications.filter(n => n.status === 'failed').length;

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="flex flex-wrap gap-4">
        <div className="bg-white rounded-xl border border-gray-100 px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-lg">
            📱
          </div>
          <div>
            <div className="text-xl font-bold text-gray-900">{notifications.length}</div>
            <div className="text-xs text-gray-500">Total Sent</div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-green-100 px-4 py-3 flex items-center gap-3">
          <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-lg">
            ✓
          </div>
          <div>
            <div className="text-xl font-bold text-green-700">{sentCount}</div>
            <div className="text-xs text-green-600">Delivered</div>
          </div>
        </div>
        {failedCount > 0 && (
          <div className="bg-white rounded-xl border border-red-100 px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-lg">
              ✗
            </div>
            <div>
              <div className="text-xl font-bold text-red-700">{failedCount}</div>
              <div className="text-xs text-red-600">Failed</div>
            </div>
          </div>
        )}
      </div>

      {/* Notification list */}
      <div className="space-y-3">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`bg-white rounded-2xl border p-4 transition-colors ${
              notification.status === 'sent'
                ? 'border-gray-100'
                : 'border-red-200 bg-red-50/30'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`inline-flex w-2 h-2 rounded-full ${
                      notification.status === 'sent' ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                  <span className="text-sm font-semibold text-gray-900">
                    {notification.parentName}
                  </span>
                  <span className="text-xs text-gray-400">
                    {notification.parentPhone}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mb-2">
                  Re: <span className="font-medium">{notification.studentName}</span> — {notification.className}
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {notification.message}
                </p>
              </div>
              <div className="text-right shrink-0">
                <span
                  className={`inline-flex px-2 py-0.5 text-xs font-bold rounded-full uppercase ${
                    notification.status === 'sent'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {notification.status}
                </span>
                <div className="text-xs text-gray-400 mt-1">
                  {new Date(notification.sentAt).toLocaleTimeString('en-ZA', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

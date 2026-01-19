'use client';

import React, { ElementType, useState } from 'react';
import {
  Calendar,
  Package,
  Bell,
  AlertTriangle,
  TrendingUp,
  Trash2,
  Check,
  Settings,
} from 'lucide-react';

/* ================= TYPES ================= */
type Notification = {
  id: number;
  title: string;
  message: string;
  time: string;
  icon: ElementType;
  color: string;
  unread?: boolean;
};

type Toggle = {
  label: string;
  description: string;
};

/* ================= DATA ================= */
const notifications: Notification[] = [
  {
    id: 1,
    title: 'New Appointment Booked',
    message:
      'Sarah Johnson booked a Swedish Massage for tomorrow at 2 PM with Maria Santos.',
    time: '5 minutes ago',
    icon: Calendar,
    // token: gold (accent)
    color: 'gold',
    unread: true,
  },
  {
    id: 2,
    title: 'Low Stock Alert',
    message:
      'Lavender Essential Oil is running low (5 units remaining). Consider reordering.',
    time: '1 hour ago',
    icon: AlertTriangle,
    color: 'rose',
  },
  {
    id: 3,
    title: 'Staff Leave Request',
    message:
      'David Kim has requested leave from Dec 28–30. Approval pending.',
    time: '2 hours ago',
    icon: Bell,
    color: 'gold',
  },
  {
    id: 4,
    title: 'Daily Summary',
    message:
      "Yesterday's revenue was $3,240 with 18 appointments. 12% higher than average!",
    time: '8 hours ago',
    icon: TrendingUp,
    color: 'gold',
  },
  {
    id: 5,
    title: 'Appointment Cancelled',
    message:
      'Michael Chen cancelled his appointment for today at 3 PM.',
    time: 'Yesterday',
    icon: Calendar,
    color: 'champagne',
  },
  {
    id: 6,
    title: 'Order Delivered',
    message:
      'Your order from AromaSupply Co. has been delivered. 12 items received.',
    time: '2 days ago',
    icon: Package,
    color: 'champagne',
  },
];

const toggles: Toggle[] = [
  {
    label: 'Appointment Notifications',
    description:
      'Get notified about new, cancelled, or rescheduled appointments',
  },
  {
    label: 'Inventory Alerts',
    description: 'Receive alerts when stock levels are low',
  },
  {
    label: 'Staff Updates',
    description: 'Notifications about leave requests and staff changes',
  },
  {
    label: 'Daily Summary',
    description: 'Receive a daily summary of business performance',
  },
  {
    label: 'New Reviews',
    description: 'Get notified when customers leave new reviews',
  },
];

// Token-to-class maps to keep Tailwind classes explicit (ensures purge picks them up)
const colorBorderMap: Record<string, string> = {
  gold: 'border-gold',
  rose: 'border-rose',
  champagne: 'border-champagne',
};

const colorBgMap: Record<string, string> = {
  gold: 'bg-gold/20',
  rose: 'bg-rose/20',
  champagne: 'bg-champagne/20',
};

const colorTextMap: Record<string, string> = {
  gold: 'text-gold',
  rose: 'text-rose',
  champagne: 'text-cocoa',
};

/* ================= PAGE ================= */
export default function NotificationsPage(): React.ReactElement {
  const [readIds, setReadIds] = useState<number[]>([]);

  const markAsRead = (id: number) => {
    setReadIds((prev) => [...prev, id]);
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-serif font-bold text-cocoa">
            Notifications
          </h1>
          <p className="text-sm text-taupe">
            Stay updated on important events and alerts
          </p>
        </div>

        <button className="px-4 py-2 text-sm rounded-lg border border-borderSoft hover:bg-linen">
          ✓ Mark All as Read
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* NOTIFICATION LIST */}
        <div className="xl:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold text-cocoa">
            Recent Notifications{' '}
            <span className="ml-2 px-2 py-0.5 rounded-full bg-linen text-xs">
              2 new
            </span>
          </h3>

          {notifications.map((n) => {
            const Icon = n.icon;
            const isRead = readIds.includes(n.id);

            return (
              <div
                key={n.id}
                className={`bg-pearl border border-borderSoft rounded-xl p-5 shadow-sm ${
                  !isRead ? `border-l-4 ${colorBorderMap[n.color]}` : ''
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex gap-4">
                    <div className={`p-2 rounded-lg ${colorBgMap[n.color]}`}>
                      <Icon
                        className={`w-4 h-4 ${colorTextMap[n.color]}`}
                      />
                    </div>

                    <div>
                      <p className="font-semibold text-cocoa">
                        {n.title}
                      </p>
                      <p className="text-sm text-taupe mt-1">
                        {n.message}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs text-taupe">{n.time}</span>
                </div>

                <div className="flex gap-4 mt-3 text-xs">
                  {!isRead && (
                    <button
                      onClick={() => markAsRead(n.id)}
                      className="flex items-center gap-1 text-taupe hover:underline"
                    >
                      <Check className="w-3 h-3" /> Mark as read
                    </button>
                  )}
                  <button className="flex items-center gap-1 text-rose hover:underline">
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* SETTINGS */}
        <div className="bg-pearl border border-borderSoft rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Settings className="w-4 h-4 text-taupe" />
            <h3 className="font-bold text-cocoa">Settings</h3>
          </div>

          <div className="space-y-5">
            {toggles.map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-semibold text-cocoa">{t.label}</p>
                  <p className="text-xs text-taupe">{t.description}</p>
                </div>

                <div className="w-10 h-5 bg-linen rounded-full relative">
                  <div className="absolute right-1 top-1 w-3 h-3 bg-pearl rounded-full shadow" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

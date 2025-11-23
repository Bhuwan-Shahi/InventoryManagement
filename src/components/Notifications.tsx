"use client";

import { Bell } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const mockNotifications = [
    { id: 1, title: "Low Stock Alert", message: "Widget A is running low (5 left)", type: "warning", time: "10m ago" },
    { id: 2, title: "New Order", message: "Order #1024 received", type: "info", time: "1h ago" },
];

export function Notifications() {
    const [isOpen, setIsOpen] = useState(false);
    const [notifications, setNotifications] = useState(mockNotifications);
    const unreadCount = notifications.length;

    const markAllRead = () => {
        setNotifications([]);
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-moon-5 hover:bg-moon-1 rounded-full transition-colors relative"
            >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-moon-1 py-2 z-50">
                    <div className="px-4 py-2 border-b border-moon-1 flex justify-between items-center">
                        <h3 className="font-semibold text-moon-5">Notifications</h3>
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllRead}
                                className="text-xs text-moon-4 cursor-pointer hover:underline"
                            >
                                Mark all read
                            </button>
                        )}
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-4 text-center text-gray-500 text-sm">No new notifications</div>
                        ) : (
                            notifications.map((notif) => (
                                <div key={notif.id} className="px-4 py-3 hover:bg-moon-1/30 transition-colors cursor-pointer">
                                    <div className="flex justify-between items-start mb-1">
                                        <p className="text-sm font-medium text-moon-5">{notif.title}</p>
                                        <span className="text-xs text-gray-400">{notif.time}</span>
                                    </div>
                                    <p className="text-xs text-gray-600">{notif.message}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, ShoppingCart, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/products", label: "Products", icon: Package },
    { href: "/orders", label: "Orders", icon: ShoppingCart },
    { href: "/suppliers", label: "Suppliers", icon: Users },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-moon-5 text-moon-1 flex flex-col h-screen fixed left-0 top-0 border-r border-moon-4">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-moon-1">Inventory</h1>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                                isActive
                                    ? "bg-moon-4 text-white"
                                    : "text-moon-2 hover:bg-moon-5/50 hover:text-moon-1"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-moon-4">
                <p className="text-xs text-moon-2 text-center">© 2025 Moon Inventory</p>
            </div>
        </aside>
    );
}

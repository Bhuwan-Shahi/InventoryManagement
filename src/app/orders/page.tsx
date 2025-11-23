import { prisma } from "@/lib/prisma";
import { ShoppingCart, Filter, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export const dynamic = 'force-dynamic';

export default async function OrdersPage() {
    const orders = await prisma.order.findMany({
        include: { items: { include: { product: true } } },
        orderBy: { date: 'desc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-moon-5">Orders</h1>
                <button className="bg-moon-4 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-moon-5 transition-colors">
                    <Plus className="w-4 h-4" />
                    Create Order
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-moon-1 overflow-hidden">
                <div className="p-4 border-b border-moon-1 flex gap-4">
                    <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-gray-600 hover:bg-gray-50">
                        <Filter className="w-4 h-4" />
                        Filter Status
                    </button>
                </div>
                <div className="divide-y divide-moon-1">
                    {orders.map((order) => (
                        <div key={order.id} className="p-6 hover:bg-moon-1/30 transition-colors">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-4">
                                    <div className={cn(
                                        "p-2 rounded-lg",
                                        order.type === 'IN' ? "bg-green-100 text-green-600" : "bg-blue-100 text-blue-600"
                                    )}>
                                        <ShoppingCart className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-moon-5">Order #{order.id}</h3>
                                        <p className="text-sm text-gray-500">{new Date(order.date).toLocaleDateString()}</p>
                                    </div>
                                </div>
                                <div className={cn(
                                    "px-3 py-1 rounded-full text-xs font-medium",
                                    order.status === 'COMPLETED' ? "bg-green-100 text-green-700" :
                                        order.status === 'PENDING' ? "bg-yellow-100 text-yellow-700" :
                                            "bg-gray-100 text-gray-700"
                                )}>
                                    {order.status}
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-lg p-4">
                                <h4 className="text-sm font-medium text-gray-700 mb-2">Items</h4>
                                <ul className="space-y-2">
                                    {order.items.map((item) => (
                                        <li key={item.id} className="flex justify-between text-sm">
                                            <span className="text-gray-600">{item.product.name}</span>
                                            <span className="font-medium text-moon-5">x{item.quantity}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

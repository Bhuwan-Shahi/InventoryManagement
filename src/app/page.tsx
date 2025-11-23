import { prisma } from "@/lib/prisma";
import { Package, AlertTriangle, Users, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

export const dynamic = 'force-dynamic';

async function getDashboardData() {
  const [
    totalProducts,
    lowStockProducts,
    totalSuppliers,
    recentOrders
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { stockLevel: { lt: 10 } } }),
    prisma.supplier.count(),
    prisma.order.findMany({
      take: 5,
      orderBy: { date: 'desc' },
      include: { items: { include: { product: true } } }
    })
  ]);

  return {
    totalProducts,
    lowStockProducts,
    totalSuppliers,
    recentOrders
  };
}

export default async function Dashboard() {
  const data = await getDashboardData();

  const stats = [
    {
      label: "Total Products",
      value: data.totalProducts,
      icon: Package,
      color: "text-moon-4",
      bg: "bg-moon-1",
    },
    {
      label: "Low Stock Items",
      value: data.lowStockProducts,
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-100",
    },
    {
      label: "Total Suppliers",
      value: data.totalSuppliers,
      icon: Users,
      color: "text-moon-5",
      bg: "bg-moon-2",
    },
    {
      label: "Recent Orders",
      value: data.recentOrders.length,
      icon: ShoppingCart,
      color: "text-green-600",
      bg: "bg-green-100",
    },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-moon-5">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-moon-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                  <p className="text-2xl font-bold text-moon-5 mt-1">{stat.value}</p>
                </div>
                <div className={cn("p-3 rounded-lg", stat.bg)}>
                  <Icon className={cn("w-6 h-6", stat.color)} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-moon-1 overflow-hidden">
        <div className="p-6 border-b border-moon-1">
          <h2 className="text-lg font-semibold text-moon-5">Recent Activity</h2>
        </div>
        <div className="divide-y divide-moon-1">
          {data.recentOrders.length === 0 ? (
            <div className="p-6 text-center text-gray-500">No recent orders found.</div>
          ) : (
            data.recentOrders.map((order) => (
              <div key={order.id} className="p-6 flex items-center justify-between hover:bg-moon-1/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    order.type === 'IN' ? "bg-green-500" : "bg-blue-500"
                  )} />
                  <div>
                    <p className="font-medium text-moon-5">
                      Order #{order.id} ({order.type})
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(order.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium",
                    order.status === 'COMPLETED' ? "bg-green-100 text-green-700" :
                      order.status === 'PENDING' ? "bg-yellow-100 text-yellow-700" :
                        "bg-gray-100 text-gray-700"
                  )}>
                    {order.status}
                  </span>
                  <span className="text-sm text-gray-500">
                    {order.items.length} items
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

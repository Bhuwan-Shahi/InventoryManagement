import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function ProductList() {
    const products = await prisma.product.findMany({
        include: { supplier: true },
        orderBy: { name: 'asc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-moon-5">Products</h1>
                <Link
                    href="/products/new"
                    className="bg-moon-4 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-moon-5 transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    Add Product
                </Link>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-moon-1 flex gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                    />
                </div>
                <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 text-gray-600 hover:bg-gray-50">
                    <Filter className="w-4 h-4" />
                    Filter
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-moon-1 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-moon-1/50 border-b border-moon-1">
                        <tr>
                            <th className="px-6 py-3 text-sm font-semibold text-moon-5">Name</th>
                            <th className="px-6 py-3 text-sm font-semibold text-moon-5">Price</th>
                            <th className="px-6 py-3 text-sm font-semibold text-moon-5">Stock</th>
                            <th className="px-6 py-3 text-sm font-semibold text-moon-5">Supplier</th>
                            <th className="px-6 py-3 text-sm font-semibold text-moon-5">Location</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-moon-1">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-moon-1/30 transition-colors">
                                <td className="px-6 py-4">
                                    <Link href={`/products/${product.id}`} className="font-medium text-moon-5 hover:underline">
                                        {product.name}
                                    </Link>
                                </td>
                                <td className="px-6 py-4 text-gray-600">${product.price.toFixed(2)}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.stockLevel < 10 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                                        }`}>
                                        {product.stockLevel}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{product.supplier?.name || '-'}</td>
                                <td className="px-6 py-4 text-gray-600">{product.location || '-'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

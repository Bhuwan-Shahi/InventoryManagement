import { prisma } from "@/lib/prisma";
import { deleteProduct } from "@/app/actions";
import { ArrowLeft, Trash2, Edit } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = 'force-dynamic';

export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const product = await prisma.product.findUnique({
        where: { id: parseInt(id) },
        include: { supplier: true, orderItems: { include: { order: true } } },
    });

    if (!product) {
        notFound();
    }

    const deleteProductWithId = deleteProduct.bind(null, product.id);

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/products" className="p-2 hover:bg-moon-1 rounded-full transition-colors">
                    <ArrowLeft className="w-6 h-6 text-moon-5" />
                </Link>
                <h1 className="text-3xl font-bold text-moon-5">{product.name}</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-moon-1 space-y-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-semibold text-moon-5">Product Details</h2>
                            </div>
                            <div className="flex gap-2">
                                <button className="p-2 text-moon-4 hover:bg-moon-1 rounded-lg transition-colors">
                                    <Edit className="w-5 h-5" />
                                </button>
                                <form action={deleteProductWithId}>
                                    <button type="submit" className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-sm font-medium text-gray-500">Price</p>
                                <p className="text-lg font-medium text-moon-5">${product.price.toFixed(2)}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Stock Level</p>
                                <p className={`text-lg font-medium ${product.stockLevel < 10 ? 'text-red-600' : 'text-green-600'}`}>
                                    {product.stockLevel} units
                                </p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Location</p>
                                <p className="text-lg font-medium text-moon-5">{product.location || 'N/A'}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Supplier</p>
                                <p className="text-lg font-medium text-moon-5">{product.supplier?.name || 'N/A'}</p>
                            </div>
                        </div>

                        <div>
                            <p className="text-sm font-medium text-gray-500">Description</p>
                            <p className="text-gray-700 mt-1">{product.description || 'No description available.'}</p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-moon-1">
                        <h2 className="text-xl font-semibold text-moon-5 mb-4">Recent Orders</h2>
                        {product.orderItems.length === 0 ? (
                            <p className="text-gray-500">No order history.</p>
                        ) : (
                            <div className="space-y-4">
                                {product.orderItems.map((item) => (
                                    <div key={item.id} className="flex items-center justify-between border-b border-moon-1 pb-4 last:border-0 last:pb-0">
                                        <div>
                                            <p className="font-medium text-moon-5">Order #{item.orderId}</p>
                                            <p className="text-sm text-gray-500">{new Date(item.order.date).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-medium ${item.order.type === 'IN' ? 'text-green-600' : 'text-blue-600'}`}>
                                                {item.order.type === 'IN' ? '+' : '-'}{item.quantity}
                                            </p>
                                            <p className="text-xs text-gray-500">{item.order.status}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-moon-5 text-moon-1 p-6 rounded-xl shadow-sm">
                        <h3 className="text-lg font-semibold mb-2">Quick Actions</h3>
                        <div className="space-y-2">
                            <button className="w-full py-2 bg-moon-4 rounded-lg hover:bg-moon-3 transition-colors">
                                Adjust Stock
                            </button>
                            <button className="w-full py-2 bg-moon-4 rounded-lg hover:bg-moon-3 transition-colors">
                                Create Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

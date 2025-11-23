import { prisma } from "@/lib/prisma";
import { Users, Phone, Package, Plus } from "lucide-react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default async function SuppliersPage() {
    const suppliers = await prisma.supplier.findMany({
        include: { _count: { select: { products: true } } },
        orderBy: { name: 'asc' }
    });

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-moon-5">Suppliers</h1>
                <Link href="/suppliers/new" className="bg-moon-4 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-moon-5 transition-colors">
                    <Plus className="w-4 h-4" />
                    Add Supplier
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {suppliers.map((supplier) => (
                    <div key={supplier.id} className="bg-white p-6 rounded-xl shadow-sm border border-moon-1 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-moon-2/20 rounded-full text-moon-5">
                                <Users className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-moon-5 text-lg">{supplier.name}</h3>
                                <p className="text-xs text-gray-500">ID: {supplier.id}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-gray-600">
                                <Phone className="w-4 h-4" />
                                <span className="text-sm">{supplier.contactInfo || 'No contact info'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600">
                                <Package className="w-4 h-4" />
                                <span className="text-sm">{supplier._count.products} Products Supplied</span>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-moon-1 flex justify-end">
                            <button className="text-sm text-moon-4 hover:text-moon-3 font-medium">
                                View Details
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

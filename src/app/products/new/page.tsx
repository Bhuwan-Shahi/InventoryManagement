import { prisma } from "@/lib/prisma";
import { createProduct } from "@/app/actions";
import { Save } from "lucide-react";

export default async function AddProduct() {
    const suppliers = await prisma.supplier.findMany();

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-moon-5">Add New Product</h1>

            <form action={createProduct} className="bg-white p-8 rounded-xl shadow-sm border border-moon-1 space-y-6">
                <div className="grid grid-cols-1 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                    />
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            id="price"
                            step="0.01"
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="stockLevel" className="block text-sm font-medium text-gray-700">Initial Stock</label>
                        <input
                            type="number"
                            name="stockLevel"
                            id="stockLevel"
                            defaultValue={0}
                            required
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
                        <input
                            type="text"
                            name="location"
                            id="location"
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="supplierId" className="block text-sm font-medium text-gray-700">Supplier</label>
                        <select
                            name="supplierId"
                            id="supplierId"
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        >
                            <option value="">Select a supplier...</option>
                            {suppliers.map((supplier) => (
                                <option key={supplier.id} value={supplier.id}>
                                    {supplier.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-moon-4 text-white py-3 rounded-lg font-semibold hover:bg-moon-5 transition-colors flex items-center justify-center gap-2"
                    >
                        <Save className="w-5 h-5" />
                        Save Product
                    </button>
                </div>
            </form>
        </div>
    );
}

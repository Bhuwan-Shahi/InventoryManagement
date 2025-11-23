import { createSupplier } from "@/app/actions";
import { Save } from "lucide-react";

export default function AddSupplier() {
    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <h1 className="text-3xl font-bold text-moon-5">Add New Supplier</h1>

            <form action={createSupplier} className="bg-white p-8 rounded-xl shadow-sm border border-moon-1 space-y-6">
                <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">Supplier Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="contactInfo" className="block text-sm font-medium text-gray-700">Contact Info</label>
                    <textarea
                        name="contactInfo"
                        id="contactInfo"
                        rows={3}
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moon-3"
                        placeholder="Email, Phone, Address..."
                    />
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        className="w-full bg-moon-4 text-white py-3 rounded-lg font-semibold hover:bg-moon-5 transition-colors flex items-center justify-center gap-2"
                    >
                        <Save className="w-5 h-5" />
                        Save Supplier
                    </button>
                </div>
            </form>
        </div>
    );
}

'use server'

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
    const name = formData.get("name") as string;
    const sku = `PROD-${Date.now()}`; // Auto-generate SKU
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const stockLevel = parseInt(formData.get("stockLevel") as string);
    const location = formData.get("location") as string;
    const supplierId = formData.get("supplierId") ? parseInt(formData.get("supplierId") as string) : null;

    await prisma.product.create({
        data: {
            name,
            sku,
            description,
            price,
            stockLevel,
            location,
            supplierId,
        },
    });

    revalidatePath("/products");
    redirect("/products");
}

export async function deleteProduct(id: number) {
    await prisma.product.delete({
        where: { id },
    });
    revalidatePath("/products");
    redirect("/products");
}

export async function createSupplier(formData: FormData) {
    const name = formData.get("name") as string;
    const contactInfo = formData.get("contactInfo") as string;

    await prisma.supplier.create({
        data: {
            name,
            contactInfo,
        },
    });

    revalidatePath("/suppliers");
    redirect("/suppliers");
}

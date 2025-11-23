import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // Create Suppliers
        const supplier1 = await prisma.supplier.create({
            data: {
                name: 'Acme Corp',
                contactInfo: 'contact@acme.com',
            },
        });

        const supplier2 = await prisma.supplier.create({
            data: {
                name: 'Global Supplies',
                contactInfo: 'info@globalsupplies.com',
            },
        });

        // Create Products
        const product1 = await prisma.product.create({
            data: {
                name: 'Widget A',
                sku: 'WID-A-001',
                description: 'A high quality widget',
                price: 19.99,
                stockLevel: 100,
                location: 'Shelf A1',
                supplierId: supplier1.id,
            },
        });

        const product2 = await prisma.product.create({
            data: {
                name: 'Gadget B',
                sku: 'GAD-B-002',
                description: 'A useful gadget',
                price: 29.99,
                stockLevel: 5, // Low stock
                location: 'Shelf B2',
                supplierId: supplier2.id,
            },
        });

        const product3 = await prisma.product.create({
            data: {
                name: 'Tool C',
                sku: 'TOL-C-003',
                description: 'Essential tool',
                price: 9.99,
                stockLevel: 50,
                location: 'Shelf C3',
                supplierId: supplier1.id,
            },
        });

        // Create Orders
        await prisma.order.create({
            data: {
                type: 'IN',
                status: 'COMPLETED',
                items: {
                    create: [
                        { productId: product1.id, quantity: 50 },
                        { productId: product3.id, quantity: 20 },
                    ],
                },
            },
        });

        await prisma.order.create({
            data: {
                type: 'OUT',
                status: 'PENDING',
                items: {
                    create: [
                        { productId: product2.id, quantity: 2 },
                    ],
                },
            },
        });

        return NextResponse.json({ message: "Seed successful" });
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}

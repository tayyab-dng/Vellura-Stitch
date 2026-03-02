"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    details: string[];
    images: string[];
}

export default function ProductGrid() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            const { data, error } = await supabase
                .from("products")
                .select("*")
                .order("created_at", { ascending: true });

            if (error) {
                console.error("Error fetching products:", error);
            } else {
                setProducts(data || []);
            }
            setLoading(false);
        }

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <section className="py-24 px-6 max-w-7xl mx-auto flex justify-center">
                <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            </section>
        );
    }

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase">Featured Arrivals</h2>
                <Link href="/collection" className="text-sm border-b border-foreground pb-1 hover:text-muted hover:border-muted transition-colors">
                    View All
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {products.map((product, index) => (
                    <Link
                        href={`/product/${product.id}`}
                        key={product.id}
                        className="group relative block cursor-pointer"
                        style={{ animationDelay: `${index * 150}ms` }}
                    >
                        {/* Image Container */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-surface mb-4 rounded-sm shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                            <img
                                src={product.images[0]}
                                alt={product.name}
                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                            />
                            {/* Quick action slider */}
                            <div className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center">
                                <span className="text-white text-sm font-semibold tracking-wider uppercase hover:text-gray-300 transition-colors">
                                    Quick View
                                </span>
                            </div>
                        </div>

                        {/* Product Details */}
                        <div className="flex justify-between items-start">
                            <h3 className="font-semibold text-lg">{product.name}</h3>
                            <span className="text-muted">${Number(product.price).toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-muted mt-1">Premium Collection</p>
                    </Link>
                ))}
            </div>
        </section>
    );
}

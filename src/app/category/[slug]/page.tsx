"use client";

import { ReactElement, useEffect, useState, use } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    details: string[];
    images: string[];
    category: string;
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const resolvedParams = use(params);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const categoryName = resolvedParams.slug.replace("-", " ");

    useEffect(() => {
        async function fetchProducts() {
            const { data, error } = await supabase
                .from("products")
                .select("*")
                .eq("category", resolvedParams.slug)
                .order("created_at", { ascending: false });

            if (error) {
                console.error("Error fetching category products:", error);
            } else {
                setProducts(data || []);
            }
            setLoading(false);
        }

        fetchProducts();
    }, [resolvedParams.slug]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <section className="py-24 px-6 text-center bg-surface/30 border-b border-white/10">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight uppercase mb-4 capitalize">
                    {categoryName}
                </h1>
                <p className="text-muted max-w-2xl mx-auto">Explore our curated collection of {categoryName} pieces.</p>
            </section>

            {/* Product Grid */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product, index) => (
                        <Link
                            href={`/product/${product.id}`}
                            key={product.id}
                            className="group relative block cursor-pointer animate-fade-in-up"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="relative aspect-[3/4] overflow-hidden bg-surface mb-4 rounded-sm shadow-sm group-hover:shadow-xl transition-shadow duration-500">
                                <img
                                    src={product.images[0]}
                                    alt={product.name}
                                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-black/80 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-center">
                                    <span className="text-white text-sm font-semibold tracking-wider uppercase group-hover:text-gray-300 transition-colors">
                                        View Details
                                    </span>
                                </div>
                            </div>

                            <div className="flex justify-between items-start">
                                <h3 className="font-semibold text-lg">{product.name}</h3>
                                <span className="text-muted">${Number(product.price).toFixed(2)}</span>
                            </div>
                            <p className="text-xs text-muted mt-1 uppercase tracking-wider">{product.category}</p>
                        </Link>
                    ))}
                </div>

                {products.length === 0 && (
                    <div className="text-center text-muted py-12">
                        No products found in the {categoryName} category.
                    </div>
                )}
            </section>
        </div>
    );
}

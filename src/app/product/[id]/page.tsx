"use client";

import { ReactElement, useEffect, useState, use } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/context/CartContext";

interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    details: string[];
    images: string[];
    category: string;
}

const Accordion = ({ title, content }: { title: string, content: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-white/10">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center py-6 text-left hover:text-gray-300 transition-colors"
            >
                <span className="font-semibold uppercase tracking-widest text-sm">{title}</span>
                <span className="text-xl font-light transform transition-transform duration-300">
                    {isOpen ? '−' : '+'}
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'
                    }`}
            >
                <div className="text-muted text-sm leading-relaxed">
                    {content}
                </div>
            </div>
        </div>
    );
};

export default function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [selectedSize, setSelectedSize] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        if (!product) return;

        if (!selectedSize) {
            setError("Please select a size before adding to cart.");
            return;
        }

        addToCart({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            size: selectedSize,
            quantity: 1
        });
    };

    useEffect(() => {
        async function fetchProduct() {
            const { data, error } = await supabase
                .from("products")
                .select("*")
                .eq("id", resolvedParams.id)
                .single();

            if (error) {
                console.error("Error fetching product:", error);
            } else if (data) {
                setProduct(data);
            }
            setLoading(false);
        }

        fetchProduct();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-light tracking-widest uppercase">Product Not Found</h1>
            </div>
        );
    }

    // Ensure we have at least images to map over (fallback to duplicate primary if only 1 image exists)
    const displayImages = product.images.length > 1
        ? product.images
        : [product.images[0], product.images[0]];

    return (
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12 lg:gap-24 animate-fade-in-up">
            {/* Product Images (Left) - Vertical Scroll Gallery */}
            <div className="w-full md:w-1/2 flex flex-col gap-8">
                {displayImages.map((img, idx) => (
                    <div key={idx} className="w-full aspect-[3/4] overflow-hidden bg-surface relative group">
                        <img
                            src={img}
                            alt={`${product.name} - View ${idx + 1}`}
                            className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                        />
                    </div>
                ))}
            </div>

            {/* Product Info (Right) - Sticky Container */}
            <div className="w-full md:w-1/2 md:sticky top-24 pt-4 md:pt-0 self-start">
                <div className="mb-2 text-sm text-muted uppercase tracking-widest">{product.category || 'Collection'}</div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">{product.name}</h1>
                <div className="text-2xl font-light mb-8">${Number(product.price).toFixed(2)}</div>

                <p className="text-muted leading-relaxed mb-10 text-lg">{product.description}</p>

                <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-sm font-medium uppercase tracking-wider">Size</span>
                        <button className="text-xs text-muted underline hover:text-white transition-colors">Size Guide</button>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {['S', 'M', 'L', 'XL'].map((size) => (
                            <button
                                key={size}
                                onClick={() => {
                                    setSelectedSize(size);
                                    setError(null);
                                }}
                                className={`py-4 text-sm font-medium border transition-all duration-300 ${selectedSize === size ? 'border-white bg-white text-black scale-[0.98]' : 'border-white/20 hover:border-white/60'}`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {error && (
                    <div className="mb-4 text-red-400 text-sm font-medium tracking-wide">
                        {error}
                    </div>
                )}

                <button
                    onClick={handleAddToCart}
                    className="w-full bg-white text-black font-bold uppercase tracking-widest py-5 mb-12 hover:bg-gray-200 transition-colors hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-[0.99] duration-300"
                >
                    Add to Cart
                </button>

                <div className="border-t border-white/10 mt-12">
                    <Accordion
                        title="Details"
                        content={
                            <ul className="list-disc list-inside space-y-2">
                                {product.details.map((detail, idx) => (
                                    <li key={idx}>{detail}</li>
                                ))}
                            </ul>
                        }
                    />
                    <Accordion
                        title="Shipping & Returns"
                        content={
                            <div className="space-y-4">
                                <p>Complimentary express shipping on all orders over $500.</p>
                                <p>All orders are processed within 1-2 business days. Delivery times vary by region.</p>
                                <p>We offer free returns within 14 days of receipt for all unworn garments in original packaging with tags attached.</p>
                            </div>
                        }
                    />
                    <Accordion
                        title="Care Instructions"
                        content={
                            <p>To preserve the exquisite quality of this garment, we highly recommend professional dry cleaning only. Store in a cool, dry place away from direct sunlight.</p>
                        }
                    />
                </div>
            </div>
        </div>
    );
}

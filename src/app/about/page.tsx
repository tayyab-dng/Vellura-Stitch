"use client";

import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
                        alt="Atelier"
                        className="w-full h-full object-cover opacity-40"
                    />
                </div>
                <div className="relative z-10 text-center max-w-4xl px-6 animate-fade-in-up">
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 uppercase">
                        The Philosophy of Aura
                    </h1>
                    <p className="text-lg md:text-xl text-muted font-light max-w-2xl mx-auto">
                        Redefining modern luxury through uncompromising craftsmanship and timeless architectural design.
                    </p>
                </div>
            </section>

            {/* Craftsmanship Section */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="order-2 md:order-1 space-y-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase">Uncompromising Craft</h2>
                        <p className="text-muted leading-relaxed text-lg">
                            Every garment we create is born from an obsession with detail. We source only the rarest materials from heritage mills across Italy and Japan, ensuring that each piece not only looks extraordinary but performs impeccably over decades.
                        </p>
                        <p className="text-muted leading-relaxed text-lg">
                            Our silhouettes are architectural assertions. Sharp lines balance draped luxury, creating a wardrobe that acts as modern armor for the discerning individual.
                        </p>
                    </div>
                    <div className="order-1 md:order-2 aspect-[4/5] relative overflow-hidden bg-surface">
                        <img
                            src="https://images.unsplash.com/photo-1558769132-cb1fac0840c2?q=80&w=2070&auto=format&fit=crop"
                            alt="Fabric Detail"
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                        />
                    </div>
                </div>
            </section>

            {/* Sustainable Vision */}
            <section className="py-24 bg-surface/30">
                <div className="max-w-4xl mx-auto text-center px-6 space-y-8">
                    <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase">A Sustainable Vision</h2>
                    <p className="text-muted leading-relaxed text-lg">
                        Luxury means responsibility. We produce in strictly limited quantities to eliminate waste. Our packaging is 100% biodegradable, and our supply chain represents the pinnacle of ethical creation.
                    </p>
                    <div className="pt-8">
                        <Link
                            href="/collection"
                            className="inline-block px-8 py-4 bg-white text-black font-bold uppercase tracking-widest text-sm hover:bg-gray-200 transition-colors"
                        >
                            Explore the Collection
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

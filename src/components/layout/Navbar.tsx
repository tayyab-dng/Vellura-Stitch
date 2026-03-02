"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const { openCart, cartCount } = useCart();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass flex items-center justify-between px-6 py-4 transition-all duration-300">
            <div className="flex items-center space-x-6">
                <Link href="/" className="text-xl font-bold tracking-widest uppercase">
                    Aura
                </Link>
                <div className="hidden md:flex space-x-4">
                    <Link href="/new-arrivals" className="text-sm font-medium hover:text-muted transition-colors">
                        New Arrivals
                    </Link>
                    <Link href="/collection" className="text-sm font-medium hover:text-muted transition-colors">
                        Collection
                    </Link>
                    <Link href="/about" className="text-sm font-medium hover:text-muted transition-colors">
                        About Us
                    </Link>
                </div>
            </div>

            <div className="flex items-center space-x-4">
                <button
                    className="text-sm font-medium hover:text-white transition-colors relative"
                    onClick={openCart}
                >
                    Cart ({cartCount})
                </button>
            </div>
        </nav>
    );
}

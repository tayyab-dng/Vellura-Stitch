"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";

export default function CartDrawer() {
    const { isCartOpen, closeCart, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity animate-fade-in"
                onClick={closeCart}
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 h-full w-full max-w-md bg-surface border-l border-white/10 z-50 flex flex-col transform transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] translate-x-0 shadow-2xl">
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-white/10">
                    <h2 className="text-xl font-bold tracking-widest uppercase">Shopping Bag</h2>
                    <button
                        onClick={closeCart}
                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                        aria-label="Close cart"
                    >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                    {cartItems.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-muted space-y-4">
                            <svg className="w-12 h-12 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <p className="tracking-widest uppercase text-sm">Your bag is empty</p>
                            <button onClick={closeCart} className="text-white underline text-xs mt-2 hover:text-gray-300">Continue Shopping</button>
                        </div>
                    ) : (
                        cartItems.map((item) => (
                            <div key={item.id} className="flex gap-4 group">
                                <div className="w-24 aspect-[3/4] overflow-hidden bg-black relative flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between py-1">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-semibold text-sm pr-4 line-clamp-2 leading-tight">{item.name}</h3>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-muted hover:text-white transition-colors p-1 -m-1"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                        <p className="text-xs text-muted mt-1 uppercase tracking-wider">Size: {item.size}</p>
                                    </div>
                                    <div className="flex justify-between items-end mt-4">
                                        <div className="flex items-center border border-white/20">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
                                            >-</button>
                                            <span className="w-8 text-center text-sm">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center hover:bg-white/10 transition-colors"
                                            >+</button>
                                        </div>
                                        <div className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {cartItems.length > 0 && (
                    <div className="p-6 border-t border-white/10 bg-surface">
                        <div className="flex justify-between items-center mb-6">
                            <span className="uppercase tracking-widest text-sm text-muted">Subtotal</span>
                            <span className="text-xl font-bold">${cartTotal.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-muted mb-6 text-center">Shipping & taxes calculated at checkout.</p>
                        <Link href="/checkout" onClick={closeCart} className="block w-full bg-white text-black font-bold uppercase tracking-widest py-4 text-center hover:bg-gray-200 transition-colors hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] active:scale-[0.99] duration-300">
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}

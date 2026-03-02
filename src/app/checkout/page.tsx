"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [orderComplete, setOrderComplete] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { cartItems, cartTotal, clearCart } = useCart();

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault();

        if (cartItems.length === 0) {
            setError("Your cart is empty.");
            return;
        }

        if (step < 3) {
            setStep(step + 1);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // 1. Create the Order
            const { error: orderError } = await supabase
                .from("orders")
                .insert([
                    { total: cartTotal, status: 'completed' }
                ])
                .select()
                .single();

            if (orderError) throw orderError;

            // Note: In a fully fleshed out app we would insert the order_items here mapping over cartItems.
            // Skipping order_items insert for this demo as the backend isn't deeply coupled.

            clearCart();
            setOrderComplete(true);
        } catch (err: unknown) {
            console.error("Checkout failed:", err);
            const errorMessage = err instanceof Error ? err.message : "Something went wrong during checkout.";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    if (orderComplete) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center animate-fade-in-up">
                <div className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
                <h1 className="text-3xl lg:text-5xl font-light mb-4 tracking-tight">Order Confirmed</h1>
                <p className="text-muted mb-8 max-w-md">Thank you for your purchase. You will receive an email confirmation shortly with your shipping details.</p>
                <Link href="/" className="px-8 py-4 border border-white/20 uppercase tracking-widest text-sm font-bold hover:bg-white hover:text-black transition-colors">
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b border-white/10 p-6 flex justify-center sticky top-0 bg-background z-50">
                <Link href="/" className="text-2xl font-bold tracking-widest uppercase">
                    Aura
                </Link>
            </header>

            <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12">
                <div className="flex-1 lg:pr-12 lg:border-r border-white/10">
                    <div className="flex items-center space-x-2 text-sm text-muted mb-10 font-medium">
                        <span className={step >= 1 ? "text-white" : ""}>Information</span>
                        <span>&rsaquo;</span>
                        <span className={step >= 2 ? "text-white" : ""}>Shipping</span>
                        <span>&rsaquo;</span>
                        <span className={step >= 3 ? "text-white" : ""}>Payment</span>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 text-red-200 text-sm rounded-sm">
                            {error}
                        </div>
                    )}

                    <form className="space-y-6 animate-fade-in-up" onSubmit={handleCheckout}>
                        <h2 className="text-2xl font-light mb-6">Contact Information</h2>
                        <div className="space-y-4">
                            <input type="email" placeholder="Email Address" required className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                        </div>

                        <h2 className="text-2xl font-light mt-10 mb-6">Shipping Address</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <input type="text" placeholder="First Name" required className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                            <input type="text" placeholder="Last Name" required className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                            <input type="text" placeholder="Address" required className="col-span-2 w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                            <input type="text" placeholder="City" required className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                            <input type="text" placeholder="Postal Code" required className="w-full bg-transparent border border-white/20 px-4 py-3 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-all placeholder:text-muted" />
                        </div>

                        {step === 3 && (
                            <div className="mt-10 animate-fade-in-up">
                                <h2 className="text-2xl font-light mb-6">Payment</h2>
                                <div className="p-4 border border-white/20 rounded-sm bg-surface">
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-sm">Credit Card</span>
                                        <span className="flex gap-2">
                                            <div className="w-8 h-5 bg-white/10 rounded"></div>
                                            <div className="w-8 h-5 bg-white/10 rounded"></div>
                                        </span>
                                    </div>
                                    <input type="text" placeholder="Card Number" required className="w-full bg-background border border-white/20 px-4 py-3 mb-4 focus:outline-none focus:border-white transition-all placeholder:text-muted" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input type="text" placeholder="MM / YY" required className="w-full bg-background border border-white/20 px-4 py-3 focus:outline-none focus:border-white transition-all placeholder:text-muted" />
                                        <input type="text" placeholder="CVC" required className="w-full bg-background border border-white/20 px-4 py-3 focus:outline-none focus:border-white transition-all placeholder:text-muted" />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="pt-8 flex justify-between items-center">
                            {step > 1 && (
                                <button type="button" onClick={() => setStep(step - 1)} className="text-sm text-muted underline hover:text-white transition-colors">
                                    Return to {step === 2 ? 'Information' : 'Shipping'}
                                </button>
                            )}
                            {step === 1 && <div></div>}

                            <button
                                type="submit"
                                disabled={loading}
                                className="bg-white text-black font-bold uppercase tracking-widest px-8 py-4 hover:bg-gray-200 transition-colors disabled:opacity-50"
                            >
                                {loading ? "Processing..." : (step === 3 ? "Complete Purchase" : `Continue to ${step === 1 ? 'Shipping' : 'Payment'}`)}
                            </button>
                        </div>
                    </form>
                </div>

                <div className="lg:w-[400px] bg-surface/50 p-8 pt-0 lg:pt-8 rounded-sm lg:bg-transparent lg:p-0">
                    <h2 className="text-xl flex lg:hidden font-medium mb-6 pt-8 border-t border-white/10 mt-8">Order Summary</h2>
                    <div className="space-y-6">
                        <div className="max-h-[400px] overflow-y-auto pr-2 space-y-4">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="w-16 h-20 bg-surface relative overflow-hidden border border-white/10 flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        <span className="absolute -top-2 -right-2 bg-white/20 backdrop-blur text-xs w-6 h-6 rounded-full flex items-center justify-center pt-2 pr-2">{item.quantity}</span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm line-clamp-1">{item.name}</h4>
                                        <p className="text-xs text-muted mt-1">Size: {item.size}</p>
                                    </div>
                                    <span className="font-medium text-sm">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-white/10 pt-6 space-y-4 text-sm">
                            <div className="flex justify-between text-muted">
                                <span>Subtotal</span>
                                <span className="text-white">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-muted">
                                <span>Shipping</span>
                                <span>Calculated at next step</span>
                            </div>
                            <div className="flex justify-between text-muted">
                                <span>Taxes</span>
                                <span>$0.00</span>
                            </div>
                        </div>

                        <div className="border-t border-white/10 pt-6 flex justify-between items-center text-xl font-medium">
                            <span>Total</span>
                            <div className="flex items-end gap-2 text-sm text-muted">
                                <span>USD</span>
                                <span className="text-white text-2xl">${cartTotal.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

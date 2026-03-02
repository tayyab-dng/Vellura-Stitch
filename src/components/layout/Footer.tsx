import Link from "next/link";

export default function Footer() {
    return (
        <footer className="w-full py-12 px-6 border-t border-surface mt-20">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="text-xl font-bold tracking-widest uppercase mb-4">Aura</h3>
                    <p className="text-muted text-sm max-w-sm">
                        State-of-the-art luxury clothing. Elegance and minimalism in every stitch.
                    </p>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Client Services</h4>
                    <ul className="space-y-2 text-sm text-muted">
                        <li><Link href="/about" className="hover:text-accent transition-colors">Our Story</Link></li>
                        <li><Link href="/collection" className="hover:text-accent transition-colors">Collections</Link></li>
                        <li><Link href="/category/outerwear" className="hover:text-accent transition-colors">Outerwear</Link></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-semibold mb-4">Newsletter</h4>
                    <p className="text-sm text-muted mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <div className="flex">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-surface px-4 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-accent transition-shadow"
                        />
                        <button className="bg-accent text-background px-4 py-2 text-sm font-medium hover:bg-muted transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-surface text-center flex justify-between items-center text-xs text-muted">
                <p>&copy; {new Date().getFullYear()} Aura Luxury. All rights reserved.</p>
                <div className="space-x-4">
                    <a href="#" className="hover:text-accent transition-colors">Instagram</a>
                    <a href="#" className="hover:text-accent transition-colors">Twitter</a>
                </div>
            </div>
        </footer>
    );
}

export default function Marquee() {
    const logos = [
        "VOGUE", "GQ", "HYPEBEAST", "HIGHSNOBIETY", "ESQUIRE", "VANITY FAIR", "FORBES", "VOGUE", "GQ", "HYPEBEAST"
    ];

    return (
        <section className="w-full bg-surface border-b border-white/5 py-8 overflow-hidden">
            <div className="relative flex max-w-full overflow-hidden">
                <div className="animate-marquee whitespace-nowrap flex items-center">
                    {logos.map((logo, index) => (
                        <span
                            key={index}
                            className="mx-12 text-2xl font-bold tracking-widest text-muted opacity-40 hover:opacity-100 hover:text-white transition-all duration-500 cursor-default"
                        >
                            {logo}
                        </span>
                    ))}
                    {/* Duplicate for seamless looping */}
                    {logos.map((logo, index) => (
                        <span
                            key={`dup-${index}`}
                            className="mx-12 text-2xl font-bold tracking-widest text-muted opacity-40 hover:opacity-100 hover:text-white transition-all duration-500 cursor-default"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}

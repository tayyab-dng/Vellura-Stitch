export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-black -mt-20">
            {/* Background Image/Video representation */}
            <div
                className="absolute inset-0 z-0 opacity-60"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            {/* Glowing Blob */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-30">
                <div className="w-96 h-96 bg-gradient-to-r from-accent-tertiary to-accent-secondary rounded-full filter blur-[100px] animate-pulse relative mix-blend-screen" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center animate-fade-in-up">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 uppercase">
                    Define Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">Aura</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl font-light">
                    The new luxury standard. Minimalist silhouettes tailored for the modern visionary.
                </p>
                <button className="px-8 py-4 bg-transparent border border-white text-white font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 ease-in-out">
                    Explore Collection
                </button>
            </div>

            <div className="absolute bottom-10 z-10 animate-bounce">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
        </section>
    );
}

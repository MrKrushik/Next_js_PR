// components/Slider.tsx
'use client';

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Sprout, Wheat, Wind } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: "Modern Way to Grow",
        highlight: "Smart Farming",
        description: "Apni zameen ki har harkat par nazar rakhein. Technology aur kheti ka sahi sangam.",
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef", 
        color: "bg-emerald-600",
        icon: <Sprout className="w-8 h-8" />
    },
    {
        id: 2,
        title: "Golden Harvest Insights",
        highlight: "High Yield",
        description: "Behtar beej aur sahi waqt par sinchai. Har fasal banegi ab munafe ki fasal.",
        image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854", 
        color: "bg-amber-600",
        icon: <Wheat className="w-8 h-8" />
    },
    {
        id: 3,
        title: "Freshness Delivered",
        highlight: "Eco Friendly",
        description: "Mitti ki sehat se lekar mandi ke bhav tak, sab kuch aapki mutthi mein.",
        image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399", 
        color: "bg-lime-600",
        icon: <Wind className="w-8 h-8" />
    }
];

export default function Slider() {
    const [current, setCurrent] = useState(0);

    const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
    const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [next]);

    const slide = slides[current];

    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-gray-50">
            {/* Background */}
            <div className={`absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100`} />

            {/* Main Content */}
            <div className="relative z-10 flex flex-col lg:flex-row items-center min-h-screen px-8 py-20">
                
                {/* Left Side: Content */}
                <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start mb-12 lg:mb-0">
                    <div className="max-w-2xl text-center lg:text-left">
                        <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
                            <div className={`p-3 rounded-2xl text-white shadow-lg ${slide.color}`}>
                                {slide.icon}
                            </div>
                            <span className="text-green-900/40 font-black tracking-[0.3em] uppercase text-sm">Next-Gen Agri</span>
                        </div>
                        
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
                            {slide.title} <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-500 italic">
                                {slide.highlight}
                            </span>
                        </h1>
                        
                        <p className="text-lg md:text-xl text-gray-600 mb-10 font-medium max-w-lg mx-auto lg:mx-0">
                            {slide.description}
                        </p>

                        <button className="group relative px-8 py-4 bg-gray-900 text-white rounded-full font-bold overflow-hidden transition-all hover:pr-12 active:scale-95 mx-auto lg:mx-0 block">
                            <span className="relative z-10">Explore Ecosystem</span>
                            <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ${slide.color}`} />
                            <span className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all">→</span>
                        </button>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="w-full lg:w-1/2 flex items-center justify-center">
                    <div className="relative w-full max-w-lg">
                        <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                            <img 
                                src={slide.image} 
                                className="w-full h-96 object-cover transition-transform duration-1000 hover:scale-105" 
                                alt={slide.title} 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                        </div>
                        
                        {/* Stats Card */}
                        <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-xl p-6 rounded-2xl shadow-xl">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">98%</div>
                                <div>
                                    <div className="text-sm font-black text-gray-800">Purity Level</div>
                                    <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Organic Certified</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-8">
                <div className="flex gap-2">
                    {slides.map((_, i) => (
                        <button 
                            key={i} 
                            onClick={() => setCurrent(i)}
                            className={`h-2 transition-all duration-500 rounded-full ${i === current ? 'w-12 bg-green-600' : 'w-3 bg-gray-300'}`}
                        />
                    ))}
                </div>
                
                <div className="flex gap-4">
                    <button onClick={prev} className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 hover:shadow-lg transition-all group">
                        <ChevronLeft className="w-5 h-5 text-gray-600 group-hover:scale-110" />
                    </button>
                    <button onClick={next} className="w-12 h-12 rounded-full border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 hover:shadow-lg transition-all group">
                        <ChevronRight className="w-5 h-5 text-gray-600 group-hover:scale-110" />
                    </button>
                </div>
            </div>
        </div>
    );
}
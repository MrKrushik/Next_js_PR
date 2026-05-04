'use client';

import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "Wheat Farmer, Punjab",
        content: "This platform transformed how I manage my 50-acre farm. The real-time weather alerts and crop health monitoring helped me increase my yield by 30% this season.",
        rating: 5,
        avatar: "👨‍🌾"
    },
    {
        name: "Priya Sharma",
        role: "Organic Farm Owner, Maharashtra",
        content: "The soil analysis and organic certification tracking features are incredible. I can now manage my entire organic certification process digitally.",
        rating: 5,
        avatar: "👩‍🌾"
    },
    {
        name: "Amit Patel",
        role: "Dairy Farmer, Gujarat",
        content: "Best investment I've made for my farm. The inventory management and milk production tracking has saved me hours of paperwork every week.",
        rating: 5,
        avatar: "🧑‍🌾"
    },
    {
        name: "Sunita Devi",
        role: "Vegetable Farmer, Bihar",
        content: "The market price predictions and direct buyer connections have helped me get better prices for my produce. My income has doubled!",
        rating: 5,
        avatar: "👩‍🌾"
    },
    {
        name: "Vikram Singh",
        role: "Cotton Farmer, Madhya Pradesh",
        content: "The pest detection and irrigation scheduling features are spot-on. I've reduced water usage by 40% while improving crop quality.",
        rating: 5,
        avatar: "👨‍🌾"
    },
    {
        name: "Meera Reddy",
        role: "Flower Farmer, Karnataka",
        content: "Excellent platform for managing flower cultivation. The bloom timing predictions and market demand analysis are game-changers.",
        rating: 5,
        avatar: "👩‍🌾"
    }
];

export default function Testimonials() {
    return (
        <section className="py-20 px-4 bg-gradient-to-br from-green-50 to-emerald-50">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Trusted by Farmers Across India
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Hear from thousands of farmers who are already growing their success with our platform
                    </p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">10,000+</div>
                        <div className="text-gray-600 font-medium">Active Farmers</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">50,000+</div>
                        <div className="text-gray-600 font-medium">Acres Managed</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">4.9/5</div>
                        <div className="text-gray-600 font-medium">User Rating</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">30%</div>
                        <div className="text-gray-600 font-medium">Avg. Yield Increase</div>
                    </div>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 relative"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 text-green-100">
                                <Quote className="w-8 h-8" />
                            </div>
                            
                            {/* Avatar and Name */}
                            <div className="flex items-center gap-4 mb-4">
                                <div className="text-4xl">{testimonial.avatar}</div>
                                <div>
                                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                                </div>
                            </div>
                            
                            {/* Rating */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            
                            {/* Content */}
                            <p className="text-gray-700 leading-relaxed">
                                "{testimonial.content}"
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-3 px-6 py-3 bg-white rounded-full shadow-md mb-6">
                        <div className="flex -space-x-2">
                            {['👨‍🌾', '👩‍🌾', '🧑‍🌾', '👨‍🌾', '👩‍🌾'].map((avatar, i) => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-sm">
                                    {avatar}
                                </div>
                            ))}
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                            Join thousands of successful farmers
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}

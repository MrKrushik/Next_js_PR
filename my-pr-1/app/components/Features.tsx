'use client';

import { Smartphone, Cloud, Shield, Zap, Users, BarChart, ArrowRight, TrendingUp, Lock, Bell, Users2, ChartBar } from 'lucide-react';

const features = [
    {
        icon: <Smartphone className="w-8 h-8" />,
        title: "Mobile First Design",
        description: "Access your farm data anytime, anywhere with our responsive mobile application designed for farmers in the field.",
        color: "from-blue-500 to-cyan-500",
        bgColor: "from-blue-50 to-cyan-50",
        stats: "100% Mobile"
    },
    {
        icon: <Cloud className="w-8 h-8" />,
        title: "Cloud Storage",
        description: "Secure cloud backup for all your agricultural data with instant synchronization across all your devices.",
        color: "from-green-500 to-emerald-500",
        bgColor: "from-green-50 to-emerald-50",
        stats: "Unlimited Storage"
    },
    {
        icon: <Shield className="w-8 h-8" />,
        title: "Data Security",
        description: "Enterprise-grade encryption protects your sensitive farm information with bank-level security protocols.",
        color: "from-purple-500 to-pink-500",
        bgColor: "from-purple-50 to-pink-50",
        stats: "256-bit Encryption"
    },
    {
        icon: <Zap className="w-8 h-8" />,
        title: "Real-time Updates",
        description: "Get instant notifications about weather changes, market prices, and crop health alerts directly on your phone.",
        color: "from-yellow-500 to-orange-500",
        bgColor: "from-yellow-50 to-orange-50",
        stats: "Live Alerts"
    },
    {
        icon: <Users className="w-8 h-8" />,
        title: "Team Collaboration",
        description: "Work together with your farm team and share insights seamlessly with role-based access control.",
        color: "from-red-500 to-rose-500",
        bgColor: "from-red-50 to-rose-50",
        stats: "Unlimited Users"
    },
    {
        icon: <BarChart className="w-8 h-8" />,
        title: "Advanced Analytics",
        description: "AI-powered insights help you make data-driven farming decisions with predictive analytics and trend analysis.",
        color: "from-indigo-500 to-blue-500",
        bgColor: "from-indigo-50 to-blue-50",
        stats: "AI-Powered"
    }
];

export default function Features() {
    return (
        <section className="py-24 px-4 bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 relative overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-200/20 to-cyan-200/20 rounded-full filter blur-3xl animate-pulse" />
                <div className="absolute top-1/2 right-0 w-96 h-96 bg-gradient-to-br from-lime-200/20 to-green-200/20 rounded-full filter blur-3xl animate-pulse delay-1000" />
                <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-200/20 to-indigo-200/20 rounded-full filter blur-3xl animate-pulse delay-2000" />
            </div>
            
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-100 to-lime-100 border border-emerald-200 rounded-full text-sm font-bold text-emerald-800 mb-8 shadow-lg">
                        <span className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></span>
                        Cutting-Edge Agricultural Technology
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-tight">
                        Powerful Features for
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-lime-500 to-green-600">
                            Modern Farming
                        </span>
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-600 max-w-5xl mx-auto leading-relaxed font-medium">
                        Everything you need to manage your farm efficiently, increase productivity, and grow your agricultural business with cutting-edge technology
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                    {features.map((feature, index) => (
                        <div 
                            key={index}
                            className="group relative p-8 bg-white/80 backdrop-blur-sm rounded-3xl border border-gray-100/50 hover:border-gray-200 hover:shadow-2xl transition-all duration-700 cursor-pointer transform hover:-translate-y-3 hover:scale-105"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Gradient Border */}
                            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                            
                            {/* Content */}
                            <div className="relative z-10">
                                {/* Icon with gradient background */}
                                <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${feature.color} text-white mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg`}>
                                    {feature.icon}
                                </div>
                                
                                {/* Stats Badge */}
                                <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${feature.color} text-white mb-4`}>
                                    {feature.stats}
                                </div>
                                
                                {/* Content */}
                                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-600 group-hover:to-lime-500 transition-all duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                                    {feature.description}
                                </p>
                                
                                {/* Learn More Link */}
                                <div className="flex items-center gap-3 text-emerald-600 font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                                    <span className="text-sm uppercase tracking-wider">Learn More</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="text-center">
                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-100 via-lime-100 to-green-100 text-emerald-900 rounded-full text-base font-bold mb-10 border-2 border-emerald-200 shadow-xl">
                        <span className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></span>
                        Join 10,000+ Farmers Already Using Our Platform
                        <span className="w-3 h-3 bg-emerald-600 rounded-full animate-pulse"></span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                        <button className="group px-10 py-5 bg-gradient-to-r from-emerald-600 via-lime-500 to-green-600 text-white rounded-full font-black hover:from-emerald-700 hover:via-lime-600 hover:to-green-700 transition-all duration-300 inline-flex items-center gap-3 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 text-lg">
                            Get Started Free
                            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
                        </button>
                        <button className="group px-10 py-5 bg-white text-gray-800 rounded-full font-black hover:bg-gray-50 transition-all duration-300 inline-flex items-center gap-3 border-2 border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl text-lg">
                            <BarChart className="w-6 h-6" />
                            Watch Demo
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

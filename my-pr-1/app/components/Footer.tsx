'use client';

import { MessageCircle, Share2, Camera, Play, Mail, Phone, MapPin, Sprout } from 'lucide-react';

const footerLinks = {
    product: [
        { name: "Features", href: "#" },
        { name: "Pricing", href: "#" },
        { name: "Mobile App", href: "#" },
        { name: "API", href: "#" },
        { name: "Integrations", href: "#" }
    ],
    company: [
        { name: "About Us", href: "#" },
        { name: "Careers", href: "#" },
        { name: "Blog", href: "#" },
        { name: "Press", href: "#" },
        { name: "Partners", href: "#" }
    ],
    resources: [
        { name: "Help Center", href: "#" },
        { name: "Documentation", href: "#" },
        { name: "Tutorials", href: "#" },
        { name: "Webinars", href: "#" },
        { name: "Community", href: "#" }
    ],
    legal: [
        { name: "Privacy Policy", href: "#" },
        { name: "Terms of Service", href: "#" },
        { name: "Cookie Policy", href: "#" },
        { name: "Security", href: "#" },
        { name: "Compliance", href: "#" }
    ]
};

const socialLinks = [
    { icon: <MessageCircle className="w-5 h-5" />, href: "#" },
    { icon: <Share2 className="w-5 h-5" />, href: "#" },
    { icon: <Camera className="w-5 h-5" />, href: "#" },
    { icon: <Play className="w-5 h-5" />, href: "#" }
];

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                    {/* Brand */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-600 rounded-xl">
                                <Sprout className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold">AgriTech Pro</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            Empowering farmers with smart technology to increase productivity, reduce costs, and grow sustainable agriculture across India.
                        </p>
                        
                        {/* Social Links */}
                        <div className="flex gap-3 mb-6">
                            {socialLinks.map((social, index) => (
                                <a 
                                    key={index}
                                    href={social.href}
                                    className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors duration-200"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-3 text-gray-400">
                                <Mail className="w-4 h-4" />
                                <span className="text-sm">support@agritechpro.in</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400">
                                <Phone className="w-4 h-4" />
                                <span className="text-sm">+91 98765 43210</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-400">
                                <MapPin className="w-4 h-4" />
                                <span className="text-sm">Pune, Maharashtra, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-4">Product</h3>
                        <ul className="space-y-3">
                            {footerLinks.product.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Company</h3>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Resources</h3>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Legal</h3>
                        <ul className="space-y-3">
                            {footerLinks.legal.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-400 hover:text-white transition-colors duration-200 text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter */}
                <div className="mt-16 p-8 bg-gray-800 rounded-2xl">
                    <div className="max-w-2xl mx-auto text-center">
                        <h3 className="text-2xl font-bold text-white mb-3">
                            Stay Updated with Farming Insights
                        </h3>
                        <p className="text-gray-400 mb-6">
                            Get weekly tips, market updates, and exclusive features delivered to your inbox
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input 
                                type="email" 
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                            />
                            <button className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors duration-200">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-400 text-sm">
                            © 2024 AgriTech Pro. All rights reserved.
                        </div>
                        <div className="flex items-center gap-6 text-gray-400 text-sm">
                            <span>Made with ❤️ for Indian farmers</span>
                            <span>•</span>
                            <span>Proudly Indian 🇮🇳</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

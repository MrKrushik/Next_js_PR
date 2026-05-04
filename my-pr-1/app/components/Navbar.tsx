"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, X, Home, Package, PlusCircle, User, Settings, HelpCircle, LogOut, Sprout, TrendingUp, Users, Shield } from "lucide-react";

export default function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setUserMenuOpen(false);
      setNotificationsOpen(false);
    };
    if (userMenuOpen || notificationsOpen) {
      document.addEventListener("click", handleClickOutside);
      return () => document.removeEventListener("click", handleClickOutside);
    }
  }, [userMenuOpen, notificationsOpen]);

  const navLinks = [
    { href: "/", label: "Home", icon: <Home className="w-4 h-4" /> },
    { href: "/addProduct", label: "Add Product", icon: <PlusCircle className="w-4 h-4" /> },
    { href: "/viewProduct", label: "Products", icon: <Package className="w-4 h-4" /> },
  ];

  const userActions = [
    { label: "Profile", icon: <User className="w-4 h-4" />, href: "/profile" },
    { label: "Settings", icon: <Settings className="w-4 h-4" />, href: "/settings" },
    { label: "Help Center", icon: <HelpCircle className="w-4 h-4" />, href: "/help" },
  ];

  const notifications = [
    { id: 1, title: "New crop season started", desc: "Wheat season is ready for planning", time: "2m ago", read: false },
    { id: 2, title: "Weather alert", desc: "Rain expected in your region", time: "1h ago", read: false },
    { id: 3, title: "Market update", desc: "Wheat prices increased by 5%", time: "3h ago", read: true },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? "bg-stone-50/90 backdrop-blur-md shadow-sm border-b border-emerald-900/10" 
        : "bg-white border-b border-transparent"
    }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Farm Logo Section */}
          <Link href="/" className="flex items-center group">
            <div className="relative flex items-center justify-center w-11 h-11 bg-emerald-600 rounded-full group-hover:bg-emerald-500 transition-all duration-300 shadow-emerald-200 shadow-lg">
              {/* Seed/Leaf Icon vibe */}
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
              </svg>
            </div>
            <div className="ml-3">
              <span className="block text-xl font-extrabold text-stone-800 tracking-tight">
                Farm<span className="text-emerald-600">Yield</span>
              </span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-emerald-700/60 font-bold leading-none">
                Organic Management
              </span>
            </div>
          </Link>

          {/* Search - Farm style (Rounded & Earthy) */}
          <div className="hidden md:flex flex-1 max-w-md mx-10">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-4 w-4 text-emerald-600/50 group-focus-within:text-emerald-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search crops, seeds or tools..."
                className="w-full pl-11 pr-4 py-2.5 bg-stone-100 border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 focus:bg-white transition-all duration-300"
              />
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-2 md:space-x-5">
            {/* Nav Links - Glassmorphism style with Green tint */}
            <div className="hidden lg:flex items-center bg-stone-100 p-1 rounded-full border border-stone-200">
              {navLinks.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 ${
                      active 
                        ? "bg-emerald-600 text-white shadow-md" 
                        : "text-stone-600 hover:text-emerald-600"
                    }`}
                  >
                    <span className="flex items-center space-x-2">
                      <span className="opacity-80">{link.icon}</span>
                      <span>{link.label}</span>
                    </span>
                  </Link>
                );
              })}
            </div>           
          </div>
        </div>
      </nav>
    </header>
  );
}
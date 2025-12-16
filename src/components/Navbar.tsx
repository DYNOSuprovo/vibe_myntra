"use client";

import Link from "next/link";
import { Search, User, Heart, ShoppingBag } from "lucide-react";
import { NAV_ITEMS } from "@/lib/constants";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 h-20 bg-white shadow-[0_4px_12px_0_rgba(0,0,0,0.05)] z-50 px-[4%] flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 mr-10">
                <div className="w-14 h-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/b/bc/Myntra_Logo.png')] bg-contain bg-no-repeat bg-center" />
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex h-full">
                <ul className="flex h-full">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.label} className="group h-full flex items-center mx-4 cursor-pointer border-b-4 border-transparent hover:border-[var(--hover-color)]" style={{ "--hover-color": item.color } as React.CSSProperties}>
                            <span className="text-[14px] font-bold text-[#282c3f] tracking-wide mb-[-4px]">
                                {item.label}
                            </span>

                            {/* Mega Menu Dropdown */}
                            <div className="absolute top-20 left-0 w-screen bg-white shadow-md border-t border-gray-100 hidden group-hover:block transition-all duration-300">
                                <div className="max-w-[1200px] mx-auto py-8 px-4 flex">
                                    {item.columns.map((col, idx) => (
                                        <div key={idx} className="flex-1 px-4 border-r border-gray-100 last:border-0">
                                            <h4 className="text-[14px] font-bold text-myntra-pink mb-4">{col.title}</h4>
                                            <ul className="space-y-2">
                                                {col.items.map((subItem) => (
                                                    <li key={subItem}>
                                                        <Link href={`/${item.label.toLowerCase()}/${subItem.toLowerCase().replace(/\s+/g, '-')}`} className="text-[14px] text-gray-500 hover:text-black hover:font-semibold transition-colors">
                                                            {subItem}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Search Bar */}
            <div className="flex-1 max-w-[500px] mx-10 hidden lg:block">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400 group-focus-within:text-[#282c3f]" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2.5 rounded-sm bg-myntra-bg text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-gray-200 focus:border-gray-200 transition-all"
                        placeholder="Search for products, brands and more"
                    />
                </div>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-6">
                <Link href="/profile" className="flex flex-col items-center cursor-pointer group">
                    <User className="h-5 w-5 text-[#282c3f]" />
                    <span className="text-[12px] font-bold text-[#282c3f] mt-[2px] group-hover:text-myntra-pink">Profile</span>
                </Link>
                <Link href="/wishlist" className="flex flex-col items-center cursor-pointer group">
                    <Heart className="h-5 w-5 text-[#282c3f]" />
                    <span className="text-[12px] font-bold text-[#282c3f] mt-[2px] group-hover:text-myntra-pink">Wishlist</span>
                </Link>
                <Link href="/checkout/cart" className="flex flex-col items-center cursor-pointer group">
                    <ShoppingBag className="h-5 w-5 text-[#282c3f]" />
                    <span className="text-[12px] font-bold text-[#282c3f] mt-[2px] group-hover:text-myntra-pink">Bag</span>
                </Link>
            </div>
        </header>
    );
}

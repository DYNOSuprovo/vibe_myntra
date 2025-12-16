"use client";

import { useState } from "react";
import Image from "next/image";
import { Heart, Star } from "lucide-react";
import Link from "next/link";

interface ProductProps {
    id: string;
    brand: string;
    name: string;
    price: number;
    originalPrice: number;
    discount: number;
    rating: number;
    ratingCount: number | string;
    images: string[];
}

export default function ProductCard({ product }: { product: ProductProps }) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    let intervalId: NodeJS.Timeout;

    const handleMouseEnter = () => {
        setIsHovered(true);
        // Simple slideshow on hover
        if (product.images.length > 1) {
            let idx = 0;
            intervalId = setInterval(() => {
                idx = (idx + 1) % product.images.length;
                setCurrentImageIndex(idx);
            }, 1000);
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        setCurrentImageIndex(0);
        if (intervalId) clearInterval(intervalId);
    };

    return (
        <div
            className="group relative flex flex-col hover:shadow-[0_2px_16px_0_rgba(0,0,0,0.1)] transition-shadow bg-white pb-2 cursor-pointer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <Link href={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
                <Image
                    src={product.images[currentImageIndex]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Rating Badge */}
                {!isHovered && (
                    <div className="absolute bottom-2 left-2 bg-white/80 backdrop-blur-sm px-1.5 py-0.5 rounded-[2px] flex items-center gap-1 shadow-sm">
                        <span className="text-[12px] font-bold">{product.rating}</span>
                        <Star className="w-3 h-3 text-teal-500 fill-teal-500" />
                        <div className="h-3 w-[1px] bg-gray-300 mx-0.5"></div>
                        <span className="text-[12px] font-normal text-gray-500">{product.ratingCount}</span>
                    </div>
                )}

                {/* Sizes Overlay (Visible on Hover) */}
                <div className={`absolute bottom-0 w-full bg-white/95 py-3 px-3 translate-y-full transition-transform duration-200 ${isHovered ? 'translate-y-0' : ''} z-10`}>
                    <h4 className="text-[14px] text-gray-700 mb-2">Sizes: <span className="text-gray-400 text-[12px] ml-1">S, M, L, XL, XXL</span></h4>
                    <div className="flex gap-2">
                        {['S', 'M', 'L', 'XL'].map(s => (
                            <div key={s} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center text-[11px] text-[#282c3f] hover:border-myntra-pink hover:text-myntra-pink">
                                {s}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Wishlist Button (Visible on Hover) */}
                <div className={`absolute bottom-[85px] w-full px-3 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <button className="w-full flex items-center justify-center gap-2 bg-white border border-gray-200 rounded-[2px] py-1.5 uppercase text-[12px] font-bold text-[#282c3f] hover:border-black shadow-sm">
                        <Heart className="w-4 h-4" />
                        Wishlist
                    </button>
                </div>
            </Link>

            <div className="px-3 mt-3">
                <h3 className="text-[16px] font-bold text-[#282c3f] truncate">{product.brand}</h3>
                <p className="text-[14px] text-[#535766] truncate font-normal">{product.name}</p>
                <div className="mt-1 flex items-center gap-2">
                    <span className="text-[14px] font-bold text-[#282c3f]">Rs. {product.price}</span>
                    <span className="text-[12px] text-gray-400 line-through">Rs. {product.originalPrice}</span>
                    <span className="text-[12px] text-[#ff905a] font-normal">({product.discount}% OFF)</span>
                </div>
            </div>
        </div>
    );
}

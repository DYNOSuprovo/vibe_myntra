"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, ShoppingBag, Heart, Truck, Tag } from "lucide-react";
import Link from "next/link";
import { PRODUCTS } from "@/lib/data";
import { notFound, useParams } from "next/navigation";

export default function ProductDetailPage() {
    const params = useParams();
    const [selectedSize, setSelectedSize] = useState<string | null>(null);

    // Params might be undefined initially or just an object
    const id = Array.isArray(params?.id) ? params.id[0] : params?.id;

    console.log("PDP Params via Hook:", params);
    const product = PRODUCTS.find(p => p.id === id);

    if (!product) {
        // Fallback for demo if id is not in static list (or 404)
        if (params.id === "1") return notFound(); // Should exist

        // For robustness in this demo, show the first product if not found, 
        // to avoid breaking the user flow if they click a random ID.
        // In a real app, this would be `return notFound()`.
        return notFound();
    }

    return (
        <div className="max-w-[1600px] mx-auto min-h-screen pb-20">
            {/* Breadcrumbs */}
            <div className="px-6 py-4 text-sm text-gray-500">
                Home / Clothing / {product.category} / {product.subCategory} / <span className="font-bold text-black">{product.name}</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 px-6">
                {/* Image Grid (Left) */}
                <div className="w-full lg:w-[58%] grid grid-cols-2 gap-2">
                    {product.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-[4/5] w-full cursor-zoom-in hover:scale-[1.02] transition-transform">
                            <Image src={img} alt={`View ${idx}`} fill className="object-cover" />
                        </div>
                    ))}
                </div>

                {/* Product Details (Right) */}
                <div className="flex-1 lg:pl-6 pt-4">
                    <h1 className="text-[24px] font-bold text-[#282c3f] mb-1">{product.brand}</h1>
                    <h2 className="text-[20px] text-[#535766] font-normal mb-4">{product.name}</h2>

                    <div className="inline-flex items-center gap-2 border border-gray-200 px-2 py-1 rounded-sm mb-6 cursor-pointer hover:border-black">
                        <span className="font-bold flex items-center gap-1 text-[14px]">
                            {product.rating} <Star className="w-3 h-3 fill-teal-500 text-teal-500" />
                        </span>
                        <span className="w-[1px] h-3 bg-gray-300"></span>
                        <span className="text-[14px] text-gray-500">{product.ratingCount} Ratings</span>
                    </div>

                    <hr className="bg-gray-200 mb-4" />

                    {/* Price */}
                    <div className="mb-6">
                        <div className="flex items-center gap-3">
                            <span className="text-[24px] font-bold text-[#282c3f]">₹{product.price}</span>
                            <span className="text-[20px] text-gray-500 line-through font-normal">MRP ₹{product.originalPrice}</span>
                            <span className="text-[20px] text-[#ff905a] font-bold">({product.discount}% OFF)</span>
                        </div>
                        <p className="text-[14px] text-[#03a685] font-bold mt-1">inclusive of all taxes</p>
                    </div>

                    {/* Size Selector */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-[16px] font-bold">SELECT SIZE</h3>
                            <span className="text-[14px] font-bold text-myntra-pink cursor-pointer uppercase">Size Chart</span>
                        </div>
                        <div className="flex gap-4">
                            {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-12 h-12 rounded-full border flex items-center justify-center font-bold text-[14px] hover:border-myntra-pink
                            ${selectedSize === size ? 'border-myntra-pink text-myntra-pink bg-pink-50' : 'border-gray-300 text-black'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 mb-8">
                        <Link href="/checkout/cart" className="flex-1">
                            <button className="w-full bg-myntra-pink text-white font-bold py-4 rounded-sm flex items-center justify-center gap-2 hover:bg-[#ff2459] transition-colors uppercase">
                                <ShoppingBag className="w-5 h-5" /> Add to Bag
                            </button>
                        </Link>
                        <button className="flex-1 border border-gray-300 text-black font-bold py-4 rounded-sm flex items-center justify-center gap-2 hover:border-black transition-colors uppercase">
                            <Heart className="w-5 h-5" /> Wishlist
                        </button>
                    </div>

                    <hr className="bg-gray-200 mb-6" />

                    {/* Delivery */}
                    <div>
                        <h3 className="text-[16px] font-bold flex items-center gap-3 mb-4">
                            DELIVERY OPTIONS <Truck className="w-5 h-5" />
                        </h3>
                        <div className="relative mb-2">
                            <input type="text" placeholder="Enter pincode" className="border border-gray-300 rounded-sm w-full max-w-[250px] p-2 pr-20 focus:outline-none focus:border-black" />
                            <button className="absolute left-[180px] top-2 text-[14px] font-bold text-myntra-pink">Check</button>
                        </div>
                        <p className="text-[12px] text-gray-500 mb-4">Please enter PIN code to check delivery time & Pay on Delivery Availability</p>

                        <ul className="space-y-2 text-[15px] text-[#282c3f]">
                            <li className="flex items-center gap-2">100% Original Products</li>
                            <li className="flex items-center gap-2">Pay on delivery might be available</li>
                            <li className="flex items-center gap-2">Easy 14 days returns and exchanges</li>
                        </ul>
                    </div>

                    <hr className="bg-gray-200 my-6" />

                    {/* Best Offers */}
                    <div>
                        <h3 className="text-[16px] font-bold flex items-center gap-3 mb-4">
                            BEST OFFERS <Tag className="w-4 h-4" />
                        </h3>
                        <ul className="space-y-3">
                            <li className="text-[14px] flex items-start gap-2">
                                <span className="font-bold text-[#282c3f]">Best Price:</span>
                                <span className="text-[#ff905a] font-bold">Rs. {product.price - 50}</span>
                            </li>
                            <li className="text-[14px] text-gray-600 list-disc ml-5">
                                Applicable on: Orders above Rs. {product.price + 100} (only on first purchase)
                            </li>
                            <li className="text-[14px] text-gray-600 list-disc ml-5">
                                Coupon code: <span className="font-bold text-black">MYNTRA200</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

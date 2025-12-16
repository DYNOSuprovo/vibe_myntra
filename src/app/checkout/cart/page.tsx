"use client";

import { X, CheckCircle, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function BagPage() {
    const [step, setStep] = useState(1); // 1: Bag, 2: Address, 3: Payment (Simulated)

    // Mock cart data
    const cartItems = [
        {
            id: "1",
            brand: "Roadster",
            name: "Men Slim Fit T-shirt",
            size: "M",
            qty: 1,
            price: 499,
            image: "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/1700944/2019/6/8/972c9498-3a37-4d5d-976c-4493b4d5c0021559989322793-HRX-by-Hrithik-Roshan-Men-Yellow-Printed-Round-Neck-T-Shirt--1.jpg"
        },
        {
            id: "2",
            brand: "H&M",
            name: "Cotton Casual Shirt",
            size: "L",
            qty: 1,
            price: 1299,
            image: "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/1700944/2019/6/8/b9a32c57-640a-4286-905c-3f2441029c9b1559989322765-HRX-by-Hrithik-Roshan-Men-Yellow-Printed-Round-Neck-T-Shirt--3.jpg"
        }
    ];

    return (
        <div className="max-w-[980px] mx-auto pt-8 pb-20">
            {/* Steps Header */}
            <div className="flex justify-center items-center gap-4 mb-10 border-b border-gray-200 pb-4">
                <span className={`text-[12px] font-bold tracking-widest ${step >= 1 ? 'text-myntra-pink border-b-2 border-myntra-pink' : 'text-gray-400'}`}>BAG</span>
                <span className="text-gray-300">----------</span>
                <span className={`text-[12px] font-bold tracking-widest ${step >= 2 ? 'text-myntra-pink border-b-2 border-myntra-pink' : 'text-gray-400'}`}>ADDRESS</span>
                <span className="text-gray-300">----------</span>
                <span className={`text-[12px] font-bold tracking-widest ${step >= 3 ? 'text-myntra-pink border-b-2 border-myntra-pink' : 'text-gray-400'}`}>PAYMENT</span>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 px-4">
                {/* Bag Items */}
                <div className="flex-1">
                    {/* Bank Offer */}
                    <div className="bg-[#fff1ec] p-3 rounded-sm border border-[#ffdbd0] flex items-center gap-2 mb-4">
                        <span className="font-bold text-[12px] text-[#282c3f]">Offers</span>
                        <span className="text-[12px] text-[#282c3f]">10% Instant Discount on HDFC Bank Credit Cards on min spend Rs 3,500</span>
                    </div>

                    {/* Address Selection */}
                    <div className="border border-gray-200 bg-white p-4 mb-4 rounded-sm flex justify-between items-center">
                        <div>
                            <p className="text-[14px] text-[#282c3f] font-bold">Deliver to: <span className="font-bold">Rahul, 560068</span></p>
                            <p className="text-[12px] text-gray-500 truncate max-w-xs">102, Green Apartments, HSR Layout, Bangalore</p>
                        </div>
                        <button className="text-myntra-pink font-bold text-[12px] border border-myntra-pink px-4 py-2 rounded-sm uppercase hover:bg-pink-50">Change Address</button>
                    </div>

                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <input type="checkbox" checked readOnly className="checked:accent-myntra-pink" />
                            <span className="text-[14px] font-bold text-[#282c3f]">2/2 ITEMS SELECTED</span>
                        </div>
                        <div className="text-[12px] font-bold text-gray-500 cursor-pointer">REMOVE</div>
                    </div>

                    {cartItems.map((item) => (
                        <div key={item.id} className="border border-gray-200 bg-white p-3 mb-4 rounded-sm flex gap-4 relative">
                            <div className="relative w-28 h-36 flex-shrink-0">
                                <Image src={item.image} alt={item.name} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-[14px]">{item.brand}</h3>
                                <p className="text-[14px] text-gray-600 mb-2">{item.name}</p>
                                <div className="flex gap-2 mb-3">
                                    <span className="bg-gray-100 px-2 py-0.5 text-[12px] font-bold text-gray-700">Size: {item.size}</span>
                                    <span className="bg-gray-100 px-2 py-0.5 text-[12px] font-bold text-gray-700">Qty: {item.qty}</span>
                                </div>
                                <div className="text-[14px] font-bold text-[#282c3f]">₹{item.price}</div>
                                <p className="text-[12px] text-green-600 mt-1 flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3" /> 14 days return available
                                </p>
                            </div>
                            <button className="absolute top-2 right-2 text-gray-400 hover:text-black hover:scale-110 active:scale-90 transition-all">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Price Details Sidebar */}
                <div className="w-full lg:w-[320px]">
                    <div className="mb-4">
                        <h4 className="text-[12px] font-bold text-gray-500 mb-2">COUPONS</h4>
                        <div className="flex justify-between items-center bg-white border border-gray-200 p-3 rounded-sm hover:shadow-md cursor-pointer transition-shadow">
                            <div className="flex items-center gap-3">
                                <Tag className="w-5 h-5 text-gray-600" />
                                <span className="font-bold text-[14px]">Apply Coupons</span>
                            </div>
                            <button className="text-myntra-pink font-bold text-[12px] uppercase">Apply</button>
                        </div>
                    </div>

                    <h4 className="text-[12px] font-bold text-gray-500 mb-2">GIFTING & PERSONALIZATION</h4>
                    <div className="bg-[#fff1ec] p-3 rounded-sm flex gap-3 items-center mb-6">
                        <Image src="https://constant.myntassets.com/checkout/assets/img/gift-big.png" alt="Gift" width={30} height={30} />
                        <div>
                            <p className="font-bold text-[12px]">Buying for a loved one?</p>
                            <p className="text-[10px] text-gray-500">Gift wrap and personalized message on card, Only for ₹25</p>
                        </div>
                        <button className="text-myntra-pink font-bold text-[12px] uppercase ml-auto">Add</button>
                    </div>

                    <div className="border border-gray-200 p-4 pt-4">
                        <h4 className="text-[12px] font-bold text-gray-500 mb-4">PRICE DETAILS (2 Items)</h4>
                        <div className="space-y-3 mb-4 border-b border-gray-100 pb-4">
                            <div className="flex justify-between text-[14px] text-[#282c3f]">
                                <span>Total MRP</span>
                                <span>₹3,598</span>
                            </div>
                            <div className="flex justify-between text-[14px] text-[#282c3f]">
                                <span>Discount on MRP</span>
                                <span className="text-[#03a685]">- ₹1,800</span>
                            </div>
                            <div className="flex justify-between text-[14px] text-[#282c3f]">
                                <span>Platform Fee</span>
                                <span className="text-[#03a685]">FREE</span>
                            </div>
                            <div className="flex justify-between text-[14px] text-[#282c3f]">
                                <span>Shipping Fee</span>
                                <span className="text-[#03a685]">FREE</span>
                            </div>
                        </div>
                        <div className="flex justify-between text-[15px] font-bold text-[#3e4152] mb-4">
                            <span>Total Amount</span>
                            <span>₹1,798</span>
                        </div>
                        <button className="w-full bg-myntra-pink text-white font-bold py-3 text-[14px] uppercase tracking-wide hover:bg-[#ff2459]">
                            Place Order
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

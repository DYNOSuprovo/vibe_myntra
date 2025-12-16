"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#fafbfc] px-[4%] pt-12 pb-10 border-t border-gray-200 mt-20 text-[#696b79] text-[14px]">
            <div className="max-w-[1200px] mx-auto">
                <div className="flex flex-col md:flex-row justify-between mb-16 gap-8">
                    {/* Column 1 */}
                    <div className="flex-1 min-w-[180px]">
                        <h5 className="font-bold text-[12px] text-black mb-6 tracking-wide">ONLINE SHOPPING</h5>
                        <ul className="space-y-1">
                            {["Men", "Women", "Kids", "Home & Living", "Beauty", "Gift Cards", "Myntra Insider"].map((item) => (
                                <li key={item}><Link href="#" className="hover:text-black hover:font-bold transition-all">{item}</Link></li>
                            ))}
                        </ul>
                        <h5 className="font-bold text-[12px] text-black mb-6 mt-6 tracking-wide">USEFUL LINKS</h5>
                        <ul className="space-y-1">
                            {["Blog", "Careers", "Site Map", "Corporate Information", "Whitehat", "Cleartrip"].map((item) => (
                                <li key={item}><Link href="#" className="hover:text-black hover:font-bold transition-all">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 2 */}
                    <div className="flex-1 min-w-[180px]">
                        <h5 className="font-bold text-[12px] text-black mb-6 tracking-wide">CUSTOMER POLICIES</h5>
                        <ul className="space-y-1">
                            {["Contact Us", "FAQ", "T&C", "Terms Of Use", "Track Orders", "Shipping", "Cancellation", "Returns", "Privacy Policy", "Grievance Officer"].map((item) => (
                                <li key={item}><Link href="#" className="hover:text-black hover:font-bold transition-all">{item}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3 - App & Social */}
                    <div className="flex-1 min-w-[250px]">
                        <h5 className="font-bold text-[12px] text-black mb-6 tracking-wide">EXPERIENCE MYNTRA APP ON MOBILE</h5>
                        <div className="flex gap-4 mb-8">
                            <div className="w-36 h-10 bg-black rounded-md flex items-center justify-center text-white text-xs cursor-pointer">
                                <span className="font-bold">Google Play</span>
                            </div>
                            <div className="w-36 h-10 bg-black rounded-md flex items-center justify-center text-white text-xs cursor-pointer">
                                <span className="font-bold">App Store</span>
                            </div>
                        </div>

                        <h5 className="font-bold text-[12px] text-black mb-4 tracking-wide">KEEP IN TOUCH</h5>
                        <div className="flex gap-4">
                            <Facebook className="w-5 h-5 cursor-pointer hover:text-myntra-pink" />
                            <Twitter className="w-5 h-5 cursor-pointer hover:text-myntra-pink" />
                            <Youtube className="w-5 h-5 cursor-pointer hover:text-myntra-pink" />
                            <Instagram className="w-5 h-5 cursor-pointer hover:text-myntra-pink" />
                        </div>
                    </div>

                    {/* Column 4 - Guarantee */}
                    <div className="flex-1 min-w-[180px]">
                        <div className="flex gap-4 mb-4 items-start">
                            <div className="w-8 h-8 relative">
                                <Image src="https://assets.myntassets.com/assets/images/retina/original.png" alt="Original" width={32} height={32} />
                            </div>
                            <div>
                                <p className="font-bold text-black text-[14px]">100% ORIGINAL</p>
                                <p className="text-[12px]">guarantee for all products at myntra.com</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-8 h-8 relative">
                                <Image src="https://assets.myntassets.com/assets/images/retina/Return.png" alt="Return" width={32} height={32} />
                            </div>
                            <div>
                                <p className="font-bold text-black text-[14px]">Return within 14days</p>
                                <p className="text-[12px]">of receiving your order</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Popular Searches */}
                <div className="border-t border-gray-200 pt-6">
                    <h5 className="font-bold text-[12px] text-black mb-4 tracking-wide">POPULAR SEARCHES</h5>
                    <p className="text-[12px] text-gray-500 leading-6">
                        Makeup | Dresses For Girls | T-Shirts | Sandals | Headphones | Babydolls | Blazers For Men | Handbags | Ladies Watches | Bags | Sport Shoes | Reebok Shoes | Puma Shoes | Boxers | Wallets | Tops | Earrings | Fastrack Watches | Kurtis | Nike | Smart Watches | Titan Watches | Designer Blouse | Gowns | Rings | Cricket Shoes | Forever 21 | Eye Makeup | Photo Frames | Punjabi Suits | Bikini | Myntra Fashion Show | Lipstick | Saree | Watches | Dresses | Lehenga | Nike Shoes | Goggles | Bras | Suit | Chinos | Shoes | Adidas Shoes | Woodland Shoes | Jewellery | Designers Sarees
                    </p>
                </div>

                <div className="border-t border-gray-200 mt-8 pt-8 flex justify-between items-center text-[12px]">
                    <p>In case of any concern, <Link href="#" className="text-black font-bold">Contact Us</Link></p>
                    <p>© 2024 www.myntra.com. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

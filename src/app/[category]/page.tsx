"use client";

import { useParams } from "next/navigation";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";
import Link from "next/link";

export default function CategoryPage() {
    const params = useParams();
    const categoryRaw = (Array.isArray(params?.category) ? params.category[0] : params?.category) || "";

    // Normalize string for comparison
    const normalize = (s: string) => s?.toLowerCase().trim();
    const currentCategory = normalize(categoryRaw);

    const filteredProducts = PRODUCTS.filter(product => {
        const productCat = normalize(product.category);
        return productCat === currentCategory || productCat.includes(currentCategory) || currentCategory.includes(productCat);
    });

    return (
        <div className="max-w-[1600px] mx-auto px-[2%] min-h-screen">
            {/* Breadcrumbs */}
            <div className="py-5 text-sm capitalize">
                <Link href="/" className="text-gray-500 hover:text-myntra-pink">Home</Link> / <span className="font-bold text-black">{categoryRaw}</span>
            </div>

            <div className="flex items-baseline gap-2 mb-6">
                <h1 className="text-[20px] font-bold capitalize">{categoryRaw} Collection</h1>
                <span className="text-gray-400 text-sm">- {filteredProducts.length} items</span>
            </div>

            <div className="flex relative items-start gap-8">
                <div className="hidden lg:block">
                    <FilterSidebar />
                </div>

                <main className="flex-1 w-full">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <h2 className="text-2xl font-bold text-gray-400 mb-4">No items found in this category</h2>
                            <p className="text-gray-500 mb-8">Try browsing our Men, Women, Kids, or Beauty collections.</p>
                            <Link href="/" className="px-6 py-3 bg-myntra-pink text-white font-bold rounded-sm uppercase tracking-wider hover:bg-[#ff2459]">
                                Go to Home
                            </Link>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

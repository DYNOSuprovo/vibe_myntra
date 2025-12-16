import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";

import { PRODUCTS } from "@/lib/data";

export default function ShopPage() {
    return (
        <div className="max-w-[1600px] mx-auto px-[2%]">
            {/* Breadcrumbs (Static for now) */}
            <div className="py-5 text-sm">
                <span className="text-gray-500">Home</span> / <span className="font-bold">Clothing</span>
            </div>

            {/* Title */}
            <div className="flex items-baseline gap-2 mb-6">
                <h1 className="text-[16px] font-bold">Myntra Fashion Store</h1>
                <span className="text-gray-400 text-sm">- {PRODUCTS.length} items</span>
            </div>

            <div className="flex relative items-start gap-8">
                <FilterSidebar />

                <main className="flex-1 w-full">
                    {/* Sort Header */}
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                        <div className="flex gap-4">
                            {/* Active Filters Tokens would go here */}
                        </div>
                        <div className="border border-gray-300 px-4 py-2 rounded-sm text-sm font-bold text-[#282c3f] cursor-pointer hover:bg-gray-50">
                            Sort by : Recommended
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                        {PRODUCTS.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}

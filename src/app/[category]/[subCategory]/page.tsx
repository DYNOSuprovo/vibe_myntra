"use client";

import { useParams } from "next/navigation";
import FilterSidebar from "@/components/FilterSidebar";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/lib/data";
import Link from "next/link";

export default function SubCategoryPage() {
    const params = useParams();
    const categoryRaw = (Array.isArray(params?.category) ? params.category[0] : params?.category) || "";
    const subCategoryRaw = (Array.isArray(params?.subCategory) ? params.subCategory[0] : params?.subCategory) || "";

    // Helper to normalize strings for comparison (remove special chars, lowercase)
    const normalize = (s: string) => s?.toLowerCase().replace(/[^a-z0-9]/g, "");

    const categoryParam = normalize(categoryRaw);
    const subCategoryParam = normalize(subCategoryRaw);

    const filteredProducts = PRODUCTS.filter(product => {
        const pCat = normalize(product.category);
        const pSub = normalize(product.subCategory);

        // 1. Check Main Category Match (Loose)
        // Special case: "home & living" or "home%20&%20living" should match "home" category
        const isHomeCategory = categoryParam.includes('home') && pCat.includes('home');
        const categoryMatch = isHomeCategory || pCat.includes(categoryParam) || categoryParam.includes(pCat);
        if (!categoryMatch) return false;

        // 2. Check SubCategory Match with "Smart Logic" for realism
        // If the URL is "sarees", we map it to "ethnic" if data is missing, or exact match if present.

        // Exact-ish match
        if (pSub.includes(subCategoryParam) || subCategoryParam.includes(pSub)) return true;

        // Smart Mappings for user requested URLs
        if ((subCategoryParam.includes('saree') || subCategoryParam.includes('ethnic') || subCategoryParam.includes('kurta')) && pSub.includes('ethnic')) return true;
        if ((subCategoryParam.includes('tshirt') || subCategoryParam.includes('top') || subCategoryParam.includes('shirt')) && pSub.includes('topwear')) return true;
        if ((subCategoryParam.includes('jean') || subCategoryParam.includes('trouser') || subCategoryParam.includes('pant') || subCategoryParam.includes('leg')) && pSub.includes('bottomwear')) return true;
        if ((subCategoryParam.includes('mask') || subCategoryParam.includes('peel') || subCategoryParam.includes('serum') || subCategoryParam.includes('lipstick')) && pSub.includes('makeup')) return true;
        if ((subCategoryParam.includes('shoe') || subCategoryParam.includes('sneaker') || subCategoryParam.includes('sandal')) && pSub.includes('footwear')) return true;
        if ((subCategoryParam.includes('bag') || subCategoryParam.includes('watch') || subCategoryParam.includes('jewel')) && pSub.includes('accessories')) return true;

        // Expanded Beauty Mappings
        if ((subCategoryParam.includes('wash') || subCategoryParam.includes('cleanser') || subCategoryParam.includes('scrub') || subCategoryParam.includes('cream') || subCategoryParam.includes('moisturizer') || subCategoryParam.includes('moisturiser')) && pSub.includes('skincare')) return true;

        if ((subCategoryParam.includes('hair') || subCategoryParam.includes('shampoo') || subCategoryParam.includes('conditioner') || subCategoryParam.includes('oil')) && pSub.includes('haircare')) return true;
        if ((subCategoryParam.includes('mascara') || subCategoryParam.includes('lip') || subCategoryParam.includes('foundation') || subCategoryParam.includes('eyeliner') || subCategoryParam.includes('blush')) && pSub.includes('makeup')) return true;

        // Joggers, Track Pants
        if ((subCategoryParam.includes('jogger') || subCategoryParam.includes('track') || subCategoryParam.includes('trouser') || subCategoryParam.includes('pant')) && pSub.includes('bottomwear')) return true;

        // Jackets & Outerwear
        if ((subCategoryParam.includes('jacket') || subCategoryParam.includes('coat') || subCategoryParam.includes('hoodie') || subCategoryParam.includes('sweater') || subCategoryParam.includes('blazer')) && pSub.includes('outerwear')) return true;

        // Home & Living Mappings
        if ((subCategoryParam.includes('bed') || subCategoryParam.includes('sheet') || subCategoryParam.includes('pillow') || subCategoryParam.includes('blanket') || subCategoryParam.includes('runner') || subCategoryParam.includes('mattress') || subCategoryParam.includes('protector')) && pSub.includes('bedding')) return true;
        if ((subCategoryParam.includes('mat') || subCategoryParam.includes('carpet') || subCategoryParam.includes('rug') || subCategoryParam.includes('floor')) && pSub.includes('flooring')) return true;
        if ((subCategoryParam.includes('towel') || subCategoryParam.includes('bath') || subCategoryParam.includes('hand') || subCategoryParam.includes('face') || subCategoryParam.includes('beach') || pSub.includes('bath')) && (pSub.includes('bath') || subCategoryParam.includes('towel'))) return true;

        // Men's Additional Categories
        if ((subCategoryParam.includes('suit') || subCategoryParam.includes('formal') || subCategoryParam.includes('blazer')) && pSub.includes('formalwear')) return true;
        if ((subCategoryParam.includes('short')) && pSub.includes('bottomwear')) return true;
        if ((subCategoryParam.includes('flip') || subCategoryParam.includes('flop') || subCategoryParam.includes('slipper') || subCategoryParam.includes('sandal')) && pSub.includes('footwear')) return true;
        if ((subCategoryParam.includes('sunglass') || subCategoryParam.includes('wallet') || subCategoryParam.includes('belt') || subCategoryParam.includes('cap') || subCategoryParam.includes('tie')) && pSub.includes('accessories')) return true;
        if ((subCategoryParam.includes('perfume') || subCategoryParam.includes('mist') || subCategoryParam.includes('deodorant') || subCategoryParam.includes('trimmer') || subCategoryParam.includes('shaver') || subCategoryParam.includes('groom')) && pSub.includes('grooming')) return true;

        // Women's Additional Categories  
        if ((subCategoryParam.includes('dress') || subCategoryParam.includes('coord') || subCategoryParam.includes('playsuit') || subCategoryParam.includes('jumpsuit') || subCategoryParam.includes('romper')) && pSub.includes('western')) return true;
        if ((subCategoryParam.includes('skirt') || subCategoryParam.includes('palazzo') || subCategoryParam.includes('culottes')) && pSub.includes('bottomwear')) return true;
        if ((subCategoryParam.includes('premium') || subCategoryParam.includes('luxury')) && pSub.includes('makeup')) return true;

        // Kids Additional Categories
        if ((subCategoryParam.includes('set') || subCategoryParam.includes('combo')) && pSub.includes('sets')) return true;
        if ((subCategoryParam.includes('lehenga') || subCategoryParam.includes('choli') || subCategoryParam.includes('kurta') || subCategoryParam.includes('ethnic')) && pSub.includes('ethnic')) return true;

        // Beauty Expansion
        if ((subCategoryParam.includes('kajal') || subCategoryParam.includes('eyeshadow') || subCategoryParam.includes('eyeliner') || subCategoryParam.includes('brow')) && pSub.includes('makeup')) return true;
        if ((subCategoryParam.includes('sunscreen') || subCategoryParam.includes('spf') || subCategoryParam.includes('lotion')) && pSub.includes('skincare')) return true;

        return false;
    });

    return (
        <div className="max-w-[1600px] mx-auto px-[2%] min-h-screen">
            {/* Breadcrumbs */}
            <div className="py-5 text-sm capitalize">
                <Link href="/" className="text-gray-500 hover:text-myntra-pink">Home</Link> /
                <Link href={`/${categoryRaw}`} className="text-gray-500 hover:text-myntra-pink mx-1">{categoryRaw}</Link> /
                <span className="font-bold text-black mx-1">{subCategoryRaw.replace(/-/g, ' ')}</span>
            </div>

            <div className="flex items-baseline gap-2 mb-6">
                <h1 className="text-[20px] font-bold capitalize">{subCategoryRaw.replace(/-/g, ' ')}</h1>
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
                            <h2 className="text-2xl font-bold text-gray-400 mb-4">Items coming soon to {subCategoryRaw}</h2>
                            <p className="text-gray-500 mb-8 max-w-md">We are currently restocking this specific category. Check out our other collections in the meantime.</p>
                            <Link href={`/${categoryRaw}`} className="px-6 py-3 bg-myntra-pink text-white font-bold rounded-sm uppercase tracking-wider hover:bg-[#ff2459]">
                                View All {categoryRaw}
                            </Link>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}

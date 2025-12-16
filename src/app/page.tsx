import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const trendingProducts = PRODUCTS.slice(0, 8); // Show first 8 products

  return (
    <div className="flex flex-col w-full bg-[#f5f5f6]">
      {/* Hero Banner Section - Static for now, envisioning a slider */}
      <section className="w-full relative mt-4 mb-6 px-0 md:px-0">
        <div className="w-full relative aspect-[2.5/1] md:aspect-[3/1] lg:aspect-[2.8/1] cursor-pointer overflow-hidden">
          {/* Main Hero Image */}
          <Image
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
            alt="End of Season Sale"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent"></div>
        </div>
      </section>

      {/* Categories - "Crazy Deals" */}
      <section className="px-[4%] mb-12">
        <h2 className="text-[24px] font-bold tracking-widest text-[#3e4152] mb-8 uppercase text-center font-assistant">
          Omg! Deals
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 justify-items-center">
          {[
            { img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80", label: "Watches" },
            { img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=400&q=80", label: "Handbags" },
            { img: "https://images.unsplash.com/photo-1519238809107-742f6aa6e843?auto=format&fit=crop&w=400&q=80", label: "Kids" },
            { img: "https://assets.myntassets.com/w_350,dpr_1.0,q_60,fl_progressive/assets/images/2023/8/4/c68a4114-1f7c-4731-8979-99c92cc0d2161691131102553-Tops---Tees.jpg", label: "Tops" },
            { img: "https://assets.myntassets.com/w_350,dpr_1.0,q_60,fl_progressive/assets/images/2023/8/4/6c507c6f-a496-419b-8d48-8df0c7dc45331691131102568-Kurta-Sets.jpg", label: "Ethnic" },
            { img: "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/318e847c-502a-4467-94a1-0e3597d515a41653999427060-U.S.-Polo-Assn..jpg", label: "Brands" },

          ].map((item, i) => (
            <Link href="/shop" key={i} className="flex flex-col items-center group cursor-pointer w-full max-w-[180px]">
              <div className="relative w-full aspect-square rounded-full overflow-hidden shadow-md border-2 border-transparent group-hover:border-myntra-pink transition-all duration-300">
                <Image src={item.img} alt={item.label} fill className="object-cover" />
              </div>
              <span className="mt-3 text-[14px] lg:text-[16px] font-bold text-[#3e4152] group-hover:text-myntra-pink transition-colors uppercase">
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Banner 2 - Men */}
      <section className="w-full relative mb-12 px-[2%]">
        <div className="relative w-full h-[300px] md:h-[400px] rounded-sm overflow-hidden cursor-pointer">
          <Image
            src="https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=2148&auto=format&fit=crop"
            alt="Men Fashion"
            fill
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors flex items-center justify-center">
            <h3 className="text-4xlmd:text-6xl font-black text-white tracking-widest uppercase drop-shadow-lg">Men's Collection</h3>
          </div>
        </div>
      </section>


      {/* Trending Now - Real Data Grid */}
      <section className="px-[3%] mb-16">
        <h2 className="text-[28px] font-bold tracking-widest text-[#3e4152] mb-10 uppercase text-left">
          Trending Now
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner 3 - Beauty */}
      <section className="w-full relative mb-16 px-[2%]">
        <div className="relative w-full h-[250px] md:h-[350px] rounded-sm overflow-hidden cursor-pointer">
          <Image
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=2070&auto=format&fit=crop"
            alt="Beauty"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10">
            <h3 className="text-3xl md:text-5xl font-bold text-white uppercase drop-shadow-md">Beauty & Glam</h3>
            <button className="mt-4 px-6 py-2 bg-white text-black font-bold uppercase text-sm hover:bg-gray-100 transition-colors">Shop Now</button>
          </div>
        </div>
      </section>

      {/* Global Brands - Keep as Logo Wall style if needed, or just remove for purely product focus. Keeping for variety. */}
      <section className="px-[4%] mb-20">
        <h2 className="text-[24px] font-bold tracking-widest text-[#3e4152] mb-8 uppercase text-left">
          Grand Global Brands
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/318e847c-502a-4467-94a1-0e3597d515a41653999427060-U.S.-Polo-Assn..jpg",
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/40319946-90cd-4401-9456-79fdba14841b1653999220317-Levi-s.jpg",
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/8ce77838-8e6e-4bb2-ad65-8b9a2c2196021653999220337-Tommy-Hilfiger.jpg",
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/9485fe13-810d-4447-9f79-994df79e0a291653999220355-H-M.jpg",
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2023/8/4/c68a4114-1f7c-4731-8979-99c92cc0d2161691131102553-Tops---Tees.jpg", // Reusing for collage effect
            "https://assets.myntassets.com/f_webp,w_326,c_limit,fl_progressive,dpr_2.0/assets/images/2022/5/31/318e847c-502a-4467-94a1-0e3597d515a41653999427060-U.S.-Polo-Assn..jpg"

          ].map((src, i) => (
            <div key={i} className="relative aspect-[3/4] cursor-pointer hover:scale-105 transition-transform">
              <Image src={src} alt="Brand" fill className="object-cover rounded-sm" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

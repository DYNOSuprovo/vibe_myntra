"use client";

import { useState } from "react";
import { Check, Search } from "lucide-react";

const FILTERS = [
    {
        id: "gender",
        name: "GENDER",
        options: ["Men", "Women", "Boys", "Girls"],
    },
    {
        id: "categories",
        name: "CATEGORIES",
        options: ["Tshirts", "Lounge Tshirts", "Shirts", "Tops", "Dresses", "Kurtas", "Jewellery Set", "Jeans"],
        searchable: true,
    },
    {
        id: "brand",
        name: "BRAND",
        options: ["Roadster", "Highlander", "H&M", "Puma", "Zara", "Nike", "Adidas", "Levis"],
        searchable: true,
    },
    {
        id: "price",
        name: "PRICE",
        options: ["Rs. 249 to Rs. 2687", "Rs. 2687 to Rs. 5125", "Rs. 5125 to Rs. 7563", "Rs. 7563 to Rs. 10001"],
    },
];

export default function FilterSidebar() {
    const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});

    const toggleFilter = (sectionId: string, value: string) => {
        setSelectedFilters((prev) => {
            const current = prev[sectionId] || [];
            const updated = current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value];
            return { ...prev, [sectionId]: updated };
        });
    };

    return (
        <aside className="w-64 min-w-[250px] pr-8 hidden lg:block sticky top-24 h-[calc(100vh-6rem)] overflow-y-auto custom-scrollbar">
            <div className="flex items-center justify-between py-4 border-b border-gray-200">
                <h3 className="font-bold text-[16px]">FILTERS</h3>
                <button
                    className="text-myntra-pink font-bold text-xs"
                    onClick={() => setSelectedFilters({})}
                >
                    CLEAR ALL
                </button>
            </div>

            {FILTERS.map((section) => (
                <div key={section.id} className="py-5 border-b border-gray-100">
                    <div className="flex justify-between items-center mb-3">
                        <h4 className="font-bold text-[14px] text-[#282c3f]">{section.name}</h4>
                        {section.searchable && (
                            <div className="bg-gray-100 rounded-full p-1 cursor-pointer">
                                <Search className="w-3 h-3 text-gray-400" />
                            </div>
                        )}
                    </div>
                    <ul className="space-y-2 max-h-48 overflow-y-auto">
                        {section.options.map((option) => (
                            <li key={option} className="flex items-center group cursor-pointer">
                                <label className="flex items-center cursor-pointer w-full">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            className="peer h-4 w-4 border border-gray-300 rounded-sm appearance-none checked:bg-myntra-pink checked:border-myntra-pink transition-colors"
                                            checked={selectedFilters[section.id]?.includes(option) || false}
                                            onChange={() => toggleFilter(section.id, option)}
                                        />
                                        <Check className="absolute top-0.5 left-0.5 w-3 h-3 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                    </div>
                                    <span className="ml-3 text-[14px] text-[#282c3f] group-hover:text-black">
                                        {option}
                                    </span>
                                    <span className="ml-auto text-[10px] text-gray-400 group-hover:text-gray-500">
                                        ({Math.floor(Math.random() * 1000)})
                                    </span>
                                </label>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </aside>
    );
}

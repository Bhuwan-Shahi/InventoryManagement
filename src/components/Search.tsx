"use client";

import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";

export function Search() {
    const [query, setQuery] = useState("");

    return (
        <div className="relative w-96">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
                type="text"
                placeholder="Search products, orders, suppliers..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-moon-1 bg-moon-1/20 focus:outline-none focus:border-moon-3 focus:bg-white transition-colors text-sm"
            />
        </div>
    );
}

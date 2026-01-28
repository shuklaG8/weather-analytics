"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { motion } from "framer-motion";

interface CitySearchProps {
    onSearch: (city: string) => void;
    loading: boolean;
}

export default function CitySearch({ onSearch, loading }: CitySearchProps) {
    const [city, setCity] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (city.trim()) {
            onSearch(city.trim());
        }
    };

    return (
        <motion.form
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="relative w-full max-w-md mx-auto mb-8"
        >
            <div className="relative group">
                <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Search city (e.g., London, Mumbai)..."
                    className="w-full px-6 py-4 rounded-full bg-white/10 dark:bg-black/20 backdrop-blur-md border border-white/20 focus:border-white/50 focus:ring-2 focus:ring-white/20 outline-none text-foreground placeholder:text-gray-400 dark:placeholder:text-gray-500 transition-all duration-300 shadow-lg group-hover:shadow-xl"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-blue-500 hover:bg-blue-600 text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed group-hover:scale-105 active:scale-95 duration-200 shadow-md"
                >
                    <Search size={20} />
                </button>
            </div>
        </motion.form>
    );
}

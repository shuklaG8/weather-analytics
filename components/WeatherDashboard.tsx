"use client";

import { useState } from "react";
import CitySearch from "./CitySearch";
import WeatherCard from "./WeatherCard";
import { motion, AnimatePresence } from "framer-motion";

export default function WeatherDashboard() {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchWeather = async (city: string) => {
        setLoading(true);
        setError(null);
        setData(null);

        try {
            // User noted the path is /analytics/city/ not /api/analytics/city/
            const response = await fetch(`/analytics/city/${city}`);
            if (!response.ok) {
                throw new Error("Failed to fetch weather data. Please try again.");
            }
            const result = await response.json();
            setData(result);
        } catch (err: any) {
            setError(err.message || "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full max-w-5xl mx-auto px-4 py-8 z-10 relative">
            <div className="text-center mb-12">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-lg mb-4"
                >
                    Weather<span className="text-blue-200">Analytics</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-blue-100/80 font-light"
                >
                    Real-time forecasts and analytics at your fingertips
                </motion.p>
            </div>

            <CitySearch onSearch={fetchWeather} loading={loading} />

            <AnimatePresence mode="wait">
                {loading && (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex justify-center items-center py-20"
                    >
                        <div className="w-12 h-12 border-4 border-blue-200/30 border-t-blue-400 rounded-full animate-spin" />
                    </motion.div>
                )}

                {error && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="bg-red-500/10 border border-red-500/20 text-red-200 p-6 rounded-2xl text-center max-w-md mx-auto backdrop-blur-sm"
                    >
                        {error}
                    </motion.div>
                )}

                {data && !loading && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <WeatherCard
                            city={data.city}
                            current={data.current}
                            forecast={data.forecast}
                            warning={data.warning}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

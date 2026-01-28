"use client";

import { motion } from "framer-motion";
import { Cloud, Thermometer, AlertTriangle, Calendar } from "lucide-react";

interface DailyForecast {
    date: string;
    min: number;
    max: number;
}

interface WeatherCardProps {
    city: string;
    current: number;
    forecast: DailyForecast[];
    warning: string | null;
}

export default function WeatherCard({ city, current, forecast, warning }: WeatherCardProps) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* Current Weather Hero */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full p-8 rounded-3xl bg-white/10 dark:bg-black/20 backdrop-blur-xl border border-white/20 shadow-2xl relative overflow-hidden"
            >
                {/* Decorative background blob */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/30 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <h2 className="text-4xl font-light text-foreground/80">{city}</h2>
                        <h1 className="text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 mt-2">
                            {Math.round(current)}°
                        </h1>
                        <div className="flex items-center justify-center md:justify-start gap-2 mt-4 text-foreground/60">
                            <Thermometer size={18} />
                            <span>Current Temperature</span>
                        </div>
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <Cloud size={80} className="text-white drop-shadow-lg" />
                        {warning && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/50 rounded-full text-red-200 text-sm font-medium animate-pulse"
                            >
                                <AlertTriangle size={16} />
                                {warning}
                            </motion.div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Forecast Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-2 md:grid-cols-5 gap-4"
            >
                {forecast.map((day, index) => (
                    <motion.div
                        key={day.date}
                        variants={item}
                        className="p-4 rounded-2xl bg-white/5 dark:bg-black/10 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors flex flex-col items-center justify-between gap-4 group"
                    >
                        <span className="text-sm font-medium text-foreground/60">{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        <Cloud size={32} className="text-blue-300 group-hover:scale-110 transition-transform duration-300" />
                        <div className="w-full flex justify-between items-center text-sm">
                            <span className="text-cyan-300 font-bold">{Math.round(day.max)}°</span>
                            <span className="text-foreground/40">{Math.round(day.min)}°</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}

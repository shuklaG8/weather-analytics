import { NextResponse } from "next/server";
import { getCityWeather } from "@/lib/weather";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { cities } = body;

        if (!cities || !Array.isArray(cities) || cities.length === 0) {
            return NextResponse.json(
                { error: "Invalid input: 'cities' array is required" },
                { status: 400 }
            );
        }

        const data = await Promise.all(
            cities.map(async (c: string) => {
                try {
                    return await getCityWeather(c);
                } catch (error) {
                    console.error(`Failed to fetch weather for ${c}`, error);
                    return null;
                }
            })
        );

        const validData = data.filter(
            (d): d is Awaited<ReturnType<typeof getCityWeather>> => d !== null
        );

        if (validData.length === 0) {
            return NextResponse.json(
                { error: "Failed to fetch weather data for any city" },
                { status: 502 }
            );
        }

        const temps = validData.map((d) => ({
            city: d.name,
            temp: d.main.temp,
        }));

        // Save to DB in parallel
        await Promise.all(
            temps.map((t) => prisma.cityWeather.create({ data: t }))
        );

        const avg =
            temps.reduce((a, b) => a + b.temp, 0) / temps.length;

        const highest = temps.reduce((a, b) =>
            b.temp > a.temp ? b : a
        );

        const lowest = temps.reduce((a, b) =>
            b.temp < a.temp ? b : a
        );

        const hotCities = temps
            .filter((t) => t.temp > 30) // Threshold can be adjusted
            .map((t) => t.city);

        return NextResponse.json({
            averageTemperature: Number(avg.toFixed(2)),
            highestTemperature: highest,
            lowestTemperature: lowest,
            hotCities,
        });
    } catch (error) {
        console.error("Error in POST /analytics/cities:", error);
        return NextResponse.json(
            { error: `Internal Server Error: ${error instanceof Error ? error.message : String(error)}` },
            { status: 500 }
        );
    }
}

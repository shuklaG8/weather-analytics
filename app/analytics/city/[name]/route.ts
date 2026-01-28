import { NextResponse } from "next/server";
import { getCityWeather, getForecast } from "@/lib/weather";

export async function GET(
    req: Request,
    { params }: { params: Promise<{ name: string }> }
) {
    const { name } = await params;
    const city = name;

    const current = await getCityWeather(city);
    const forecast = await getForecast(city);

    const daily: Record<string, number[]> = {};

    forecast.list.forEach((item: any) => {
        const date = item.dt_txt.split(" ")[0];
        if (!daily[date]) daily[date] = [];
        daily[date].push(item.main.temp);
    });

    const next5Days = Object.keys(daily)
        .slice(0, 5)
        .map((date) => ({
            date,
            min: Math.min(...daily[date]),
            max: Math.max(...daily[date]),
        }));

    const warning = next5Days.some((d) => d.max > 35)
        ? "HEAT WARNING"
        : null;

    return NextResponse.json({
        city,
        current: current.main.temp,
        forecast: next5Days,
        warning,
    });
}

import axios from "axios";

const API = "https://api.openweathermap.org/data/2.5";

const getApiKey = () => {
    const key = process.env.API_KEY;
    if (!key) throw new Error("API_KEY is not defined");
    return key;
};

export interface WeatherResponse {
    name: string;
    main: {
        temp: number;
    };
    weather: {
        main: string;
        description: string;
    }[];
}

export interface ForecastItem {
    dt_txt: string;
    main: {
        temp: number;
        temp_min: number;
        temp_max: number;
    };
}

export interface ForecastResponse {
    list: ForecastItem[];
}

export async function getCityWeather(city: string): Promise<WeatherResponse> {
    try {
        const res = await axios.get(`${API}/weather`, {
            params: {
                q: city,
                appid: getApiKey(),
                units: "metric",
            },
        });
        return res.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`Error fetching weather for ${city}:`, error.response?.data || error.message);
            throw new Error(`Failed to fetch weather for ${city}: ${error.response?.data?.message || error.message}`);
        }
        throw error;
    }
}

export async function getForecast(city: string): Promise<ForecastResponse> {
    try {
        const res = await axios.get(`${API}/forecast`, {
            params: {
                q: city,
                appid: getApiKey(),
                units: "metric",
            },
        });
        return res.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error(`Error fetching forecast for ${city}:`, error.response?.data || error.message);
            throw new Error(`Failed to fetch forecast for ${city}: ${error.response?.data?.message || error.message}`);
        }
        throw error;
    }
}

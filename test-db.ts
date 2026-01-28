import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    try {
        console.log("Attempting to connect to database...");
        await prisma.$connect();
        console.log("Successfully connected to database!");

        const count = await prisma.cityWeather.count();
        console.log(`Found ${count} records in cityweather table.`);

        await prisma.$disconnect();
    } catch (e) {
        console.error("Connection failed:", e);
        process.exit(1);
    }
}

main();

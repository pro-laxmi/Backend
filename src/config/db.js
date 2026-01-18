import { PrismaClient } from "@prisma/client";
import { config } from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables from .env file
config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Prisma is an ORM that abstracts SQL by mapping database tables to JavaScript objects.
// It generates a type-safe client from the database schema, which provides autocomplete, 
// validation, and safe query construction while still allowing complex queries.

if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not defined");
}

// For Autocompletion and recognition of the columns and tables are...
const prisma = new PrismaClient({
    log:
        process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
})

// Non-blocking I/O (the correct model) Key idea
// Start the operation, pause the function, and do other work meanwhile.
const connectDB = async () => {
    try {
        await prisma.$connect();
        console.log("Connected successfully!!");
    } catch (error) {
        console.error(`Database Connect Error: ${error.message}`);
        process.exit(0);
    }
};

const disconnectDB = async () => {
    await prisma.$disconnect();
};

export { prisma, connectDB, disconnectDB };
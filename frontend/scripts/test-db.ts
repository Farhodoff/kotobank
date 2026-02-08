import { PrismaClient } from '@prisma/client'
import { config } from 'dotenv'

// Load .env relative to CWD (frontend/)
config({ path: '.env' })

const prisma = new PrismaClient()

console.log("DATABASE_URL from env:", process.env.DATABASE_URL)

console.log("Using DB URL:", process.env.DATABASE_URL || "file:./dev.db")

async function main() {
    try {
        console.log("Connecting to database...")
        const users = await prisma.user.findMany()
        console.log("Connection successful! Found users:", users.length)

        const flashcards = await prisma.flashcard.findMany()
        console.log("Found flashcards:", flashcards.length)
    } catch (e) {
        console.error("Connection failed:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()

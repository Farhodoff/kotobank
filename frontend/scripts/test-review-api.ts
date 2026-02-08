
import { PrismaClient } from '@prisma/client'
// Fetch is global in Node > 18

const prisma = new PrismaClient()

async function main() {
    try {
        // 1. Get a flashcard
        const card = await prisma.flashcard.findFirst()
        if (!card) {
            console.log("No flashcards found. Create one first.")
            return
        }

        console.log(`Testing review on card: ${card.kanji} (ID: ${card.id})`)
        console.log(`Current Level: ${card.level}, Next Review: ${card.nextReview}`)

        // 2. Call API
        const url = `http://localhost:3000/api/flashcards/${card.id}`;
        console.log(`Sending PUT to ${url}...`)

        const response = await fetch(url, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ quality: 'good' })
        })

        if (response.ok) {
            const updated = await response.json()
            console.log("Success!")
            console.log(`New Level: ${updated.level}`)
            console.log(`Next Review: ${updated.nextReview}`)

            const diff = new Date(updated.nextReview).getTime() - new Date().getTime();
            const days = diff / (1000 * 60 * 60 * 24);
            console.log(`Interval increase ~${days.toFixed(1)} days`)

        } else {
            const text = await response.text()
            console.error("Failed:", response.status, text)
        }
    } catch (e) {
        console.error("Error:", e)
    } finally {
        await prisma.$disconnect()
    }
}

main()

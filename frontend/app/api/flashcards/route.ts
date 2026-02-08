import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const flashcards = await prisma.flashcard.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(flashcards);
    } catch (error) {
        console.error("[FLASHCARDS_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { kanji, reading, meaning, source } = body;

        if (!kanji || !reading || !meaning) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const flashcard = await prisma.flashcard.create({
            data: {
                kanji,
                reading,
                meaning,
                source,
                nextReview: new Date() // Start immediately
            }
        });

        return NextResponse.json(flashcard);
    } catch (error) {
        console.error("[FLASHCARDS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

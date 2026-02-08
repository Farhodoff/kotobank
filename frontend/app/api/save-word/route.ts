import prisma from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { kanji, reading, meaning } = body;

        if (!kanji || !reading || !meaning) {
            return new NextResponse("Missing fields", { status: 400 });
        }

        const savedWord = await prisma.savedWord.create({
            data: {
                kanji,
                reading,
                meaning
            }
        });

        return NextResponse.json(savedWord);
    } catch (error) {
        console.error("[SAVE_WORD]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

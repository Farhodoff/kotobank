
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const flashcard = await prisma.flashcard.findUnique({
            where: { id }
        });

        if (!flashcard) {
            return new NextResponse("Flashcard not found", { status: 404 });
        }

        return NextResponse.json(flashcard);
    } catch (error) {
        console.error("[FLASHCARD_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { quality } = body; // 'forgot' | 'hard' | 'good' | 'easy'

        const flashcard = await prisma.flashcard.findUnique({
            where: { id }
        });

        if (!flashcard) {
            return new NextResponse("Flashcard not found", { status: 404 });
        }

        // Simple SRS Algorithm
        let newLevel = flashcard.level;
        let nextReviewDate = new Date();
        let interval = 0;

        // Current level intervals (days): 0, 1, 3, 7, 14, 30, 90
        const intervals = [0, 1, 3, 7, 14, 30, 90];

        if (quality === 'forgot') {
            newLevel = 0;
            interval = 0; // Review immediately/tomorrow
        } else if (quality === 'hard') {
            newLevel = Math.max(0, newLevel - 1);
            interval = 1; // Review tomorrow
        } else if (quality === 'good') {
            newLevel = Math.min(intervals.length - 1, newLevel + 1);
            interval = intervals[newLevel];
        } else if (quality === 'easy') {
            newLevel = Math.min(intervals.length - 1, newLevel + 2);
            interval = intervals[newLevel];
        }

        nextReviewDate.setDate(nextReviewDate.getDate() + interval);

        const updatedFlashcard = await prisma.flashcard.update({
            where: { id },
            data: {
                level: newLevel,
                nextReview: nextReviewDate,
                reviewCount: {
                    increment: 1
                }
            }
        });

        // Log progress (optional, can be improved later)
        await prisma.dailyProgress.upsert({
            where: {
                date: new Date(new Date().setHours(0, 0, 0, 0))
            },
            update: {
                cardsReviewed: { increment: 1 }
            },
            create: {
                date: new Date(new Date().setHours(0, 0, 0, 0)),
                cardsReviewed: 1,
                cardsLearned: 0
            }
        });

        return NextResponse.json(updatedFlashcard);
    } catch (error) {
        console.error("[FLASHCARD_UPDATE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await prisma.flashcard.delete({
            where: { id }
        });

        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("[FLASHCARD_DELETE]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

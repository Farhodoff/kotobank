
import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        const progress = await prisma.dailyProgress.findMany({
            where: {
                date: {
                    gte: sevenDaysAgo
                }
            },
            orderBy: {
                date: 'asc'
            }
        });

        // Fill in missing days
        const result = [];
        for (let i = 0; i < 7; i++) {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i));
            d.setHours(0, 0, 0, 0);

            const found = progress.find(p => {
                const pd = new Date(p.date);
                pd.setHours(0, 0, 0, 0);
                return pd.getTime() === d.getTime();
            });

            result.push({
                date: d.toISOString().split('T')[0], // YYYY-MM-DD
                dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
                reviewed: found?.cardsReviewed || 0,
                learned: found?.cardsLearned || 0
            });
        }

        return NextResponse.json(result);
    } catch (error) {
        console.error("[PROGRESS_GET]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}

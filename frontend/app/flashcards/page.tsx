"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCw, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface Flashcard {
    id: string
    kanji: string
    reading: string
    meaning: string
    level: number
    nextReview: string
}

export default function FlashcardsPage() {
    const [allCards, setAllCards] = React.useState<Flashcard[]>([])
    const [reviewCards, setReviewCards] = React.useState<Flashcard[]>([])
    const [currentIndex, setCurrentIndex] = React.useState(0)
    const [isFlipped, setIsFlipped] = React.useState(false)
    const [loading, setLoading] = React.useState(true)
    const [stats, setStats] = React.useState({ reviewed: 0 })

    React.useEffect(() => {
        fetch('/api/flashcards')
            .then(res => res.json())
            .then((data: Flashcard[]) => {
                setAllCards(data)
                // Filter due cards or new cards (level 0)
                const now = new Date()
                const due = data.filter(card => {
                    if (!card.nextReview) return true // New card
                    return new Date(card.nextReview) <= now
                })
                setReviewCards(due)
                setLoading(false)
            })
            .catch(err => {
                console.error("Failed to fetch cards:", err)
                setLoading(false)
            })
    }, [])

    const handleReview = async (quality: 'forgot' | 'hard' | 'good' | 'easy') => {
        if (!reviewCards[currentIndex]) return

        const cardId = reviewCards[currentIndex].id

        // Optimistic UI update
        setIsFlipped(false)
        setStats(prev => ({ ...prev, reviewed: prev.reviewed + 1 }))

        // Move to next card immediately
        if (currentIndex < reviewCards.length) {
            setCurrentIndex(prev => prev + 1)
        }

        // Background API call
        try {
            await fetch(`/api/flashcards/${cardId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quality })
            })
        } catch (error) {
            console.error("Failed to update review:", error)
            // Ideally rollback state here if critical
        }
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#0a0a0f]">
                <Loader2 className="animate-spin text-pink-500 w-10 h-10" />
            </div>
        )
    }

    // Session Complete
    if (currentIndex >= reviewCards.length) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-[#0a0a0f] text-center p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-card p-10 rounded-3xl max-w-md w-full border border-white/10"
                >
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-2">Ajoyib natija! 🎉</h2>
                    <p className="text-muted-foreground mb-8">
                        Siz bugungi rejalashtirilgan barcha {stats.reviewed} ta so'zni takrorlab bo'ldingiz.
                    </p>
                    <div className="flex gap-4 justify-center">
                        <Link href="/jlpt-prep">
                            <Button variant="outline" className="border-white/10 hover:bg-white/5">
                                Dashboardga qaytish
                            </Button>
                        </Link>
                        <Button
                            className="bg-pink-500 hover:bg-pink-600"
                            onClick={() => window.location.reload()}
                        >
                            Yana mashq qilish
                        </Button>
                    </div>
                </motion.div>
            </div>
        )
    }

    const currentCard = reviewCards[currentIndex]

    return (
        <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
            {/* Header */}
            <div className="p-4 flex items-center justify-between">
                <Link href="/jlpt-prep">
                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div className="text-sm font-medium text-muted-foreground">
                    Review: {currentIndex + 1} / {reviewCards.length}
                </div>
                <div className="w-10" /> {/* Spacer */}
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center p-4 pb-20 max-w-2xl mx-auto w-full">
                <div className="relative w-full aspect-[4/3] max-h-[500px] perspective-1000">
                    <motion.div
                        className="w-full h-full relative preserve-3d transition-all duration-500"
                        initial={false}
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                    >
                        {/* Front */}
                        <div
                            className="absolute inset-0 backface-hidden bg-[#1a1625] border border-white/10 rounded-3xl flex flex-col items-center justify-center p-8 shadow-2xl cursor-pointer"
                            onClick={() => setIsFlipped(true)}
                        >
                            <span className="text-xs font-bold text-pink-500 uppercase tracking-widest mb-6">Kanji</span>
                            <h2 className="text-7xl md:text-8xl font-black text-white mb-8">{currentCard.kanji}</h2>
                            <p className="text-sm text-muted-foreground opacity-50">Javobni ko'rish uchun bosing</p>
                        </div>

                        {/* Back */}
                        <div
                            className="absolute inset-0 backface-hidden bg-[#1a1625] border border-pink-500/20 rounded-3xl flex flex-col items-center justify-center p-8 shadow-2xl rotate-y-180"
                        >
                            <div className="flex flex-col items-center gap-4">
                                <h2 className="text-4xl font-bold text-white">{currentCard.kanji}</h2>
                                <div className="h-px w-12 bg-white/10" />
                                <p className="text-2xl text-pink-400 font-medium">{currentCard.reading}</p>
                                <p className="text-xl text-gray-300 text-center">{currentCard.meaning}</p>
                                {['level', 'nextReview'].map(k => (
                                    <div key={k} className="hidden">{/* Preload needed data if any */}</div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Controls */}
                <div className="mt-10 w-full max-w-md">
                    {!isFlipped ? (
                        <Button
                            className="w-full h-14 text-lg font-medium bg-white text-black hover:bg-gray-200 rounded-xl"
                            onClick={() => setIsFlipped(true)}
                        >
                            Javobni ko'rish
                        </Button>
                    ) : (
                        <div className="grid grid-cols-4 gap-3">
                            <Button
                                variant="outline"
                                className="h-14 flex flex-col gap-1 border-red-900/50 bg-red-950/20 hover:bg-red-900/40 hover:text-red-200 text-red-400"
                                onClick={() => handleReview('forgot')}
                            >
                                <span className="font-bold">Qayta</span>
                                <span className="text-[10px] opacity-70">1 min</span>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 flex flex-col gap-1 border-orange-900/50 bg-orange-950/20 hover:bg-orange-900/40 hover:text-orange-200 text-orange-400"
                                onClick={() => handleReview('hard')}
                            >
                                <span className="font-bold">Qiyin</span>
                                <span className="text-[10px] opacity-70">1 kun</span>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 flex flex-col gap-1 border-blue-900/50 bg-blue-950/20 hover:bg-blue-900/40 hover:text-blue-200 text-blue-400"
                                onClick={() => handleReview('good')}
                            >
                                <span className="font-bold">Yaxshi</span>
                                <span className="text-[10px] opacity-70">3 kun</span>
                            </Button>
                            <Button
                                variant="outline"
                                className="h-14 flex flex-col gap-1 border-green-900/50 bg-green-950/20 hover:bg-green-900/40 hover:text-green-200 text-green-400"
                                onClick={() => handleReview('easy')}
                            >
                                <span className="font-bold">Oson</span>
                                <span className="text-[10px] opacity-70">7 kun</span>
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

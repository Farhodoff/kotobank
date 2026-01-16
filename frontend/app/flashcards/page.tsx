"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCw, Check, X, Layers } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Flashcard {
    kanji: string
    reading: string
    meaning: string
}

export default function FlashcardsPage() {
    const [cards, setCards] = React.useState<Flashcard[]>([])
    const [currentIndex, setCurrentIndex] = React.useState(0)
    const [isFlipped, setIsFlipped] = React.useState(false)
    const [direction, setDirection] = React.useState(0)
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {
        fetch('http://localhost:8000/vocab?limit=20')
            .then(res => res.json())
            .then(data => {
                setCards(data)
                setLoading(false)
            })
    }, [])

    const handleSwipe = (dir: number) => {
        setDirection(dir)
        setTimeout(() => {
            setIsFlipped(false)
            setCurrentIndex(prev => prev + 1)
            setDirection(0)
        }, 200)
    }

    if (loading) return <div className="flex h-[80vh] items-center justify-center"><Layers className="animate-spin text-pink-500 w-10 h-10" /></div>

    if (currentIndex >= cards.length) {
        return (
            <div className="flex flex-col items-center justify-center h-[80vh] text-center space-y-4">
                <h2 className="text-3xl font-bold text-white">Hammasi tugadi! 🎉</h2>
                <p className="text-muted-foreground">Siz bugungi belgilangan so&apos;zlarni o&apos;rganib bo&apos;ldingiz.</p>
                <Button onClick={() => window.location.reload()} variant="outline">Qayta boshlash</Button>
            </div>
        )
    }

    const currentCard = cards[currentIndex]

    return (
        <div className="container max-w-md mx-auto py-10 px-4 h-[90vh] flex flex-col justify-center">
            <div className="mb-8 text-center space-y-2">
                <h1 className="text-3xl font-bold text-white">Flashcards</h1>
                <p className="text-sm text-muted-foreground">N2 Darajasidagi So&apos;zlar ({currentIndex + 1} / {cards.length})</p>
            </div>

            <div className="relative h-[400px] w-full perspective-1000">
                <AnimatePresence>
                    <motion.div
                        key={currentIndex}
                        initial={{ scale: 0.95, opacity: 0, x: 0 }}
                        animate={{
                            scale: 1,
                            opacity: 1,
                            x: direction * 200,
                            rotate: direction * 10
                        }}
                        exit={{ x: direction * 500, opacity: 0, transition: { duration: 0.2 } }}
                        className="w-full h-full cursor-pointer relative preserve-3d transition-transform duration-500"
                        onClick={() => setIsFlipped(!isFlipped)}
                        style={{
                            transformStyle: 'preserve-3d',
                            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                        }}
                    >
                        {/* Front */}
                        <div
                            className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center border-2 border-white/10 p-8 text-center shadow-[0_0_50px_rgba(0,0,0,0.3)] bg-[#1a1625]"
                            style={{
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden',
                                zIndex: isFlipped ? 0 : 1
                            }}
                        >
                            <span className="text-xs font-bold text-pink-500 uppercase tracking-widest mb-4">Kanji</span>
                            <h2 className="text-6xl font-black text-white mb-4">{currentCard.kanji}</h2>
                            <p className="text-sm text-muted-foreground mt-4">(Click to flip)</p>
                        </div>

                        {/* Back */}
                        <div
                            className="absolute inset-0 rounded-3xl flex flex-col items-center justify-center border-2 border-pink-500/30 p-8 text-center bg-[#0d0b14]"
                            style={{
                                transform: 'rotateY(180deg)',
                                backfaceVisibility: 'hidden',
                                WebkitBackfaceVisibility: 'hidden',
                                zIndex: isFlipped ? 1 : 0
                            }}
                        >
                            <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">Reading & Meaning</span>
                            <h3 className="text-3xl font-bold text-white mb-2">{currentCard.reading || "..."}</h3>
                            <div className="w-12 h-1 bg-gradient-to-r from-pink-500 to-blue-500 rounded-full my-4" />
                            <p className="text-xl text-gray-300 font-medium leading-relaxed">
                                {currentCard.meaning || "Tarjima topilmadi"}
                            </p>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            <div className="mt-8 flex justify-center items-center gap-6">
                <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full w-14 h-14 border-red-500/50 text-red-500 hover:bg-red-500/20 hover:text-red-400"
                    onClick={() => handleSwipe(-1)}
                >
                    <X className="w-6 h-6" />
                </Button>

                <Button
                    size="lg"
                    variant="ghost"
                    className="rounded-full text-muted-foreground hover:bg-white/10"
                    onClick={() => setIsFlipped(!isFlipped)}
                >
                    <RotateCw className="w-5 h-5" />
                </Button>

                <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full w-14 h-14 border-green-500/50 text-green-500 hover:bg-green-500/20 hover:text-green-400"
                    onClick={() => handleSwipe(1)}
                >
                    <Check className="w-6 h-6" />
                </Button>
            </div>
        </div>
    )
}

"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ArrowLeft, BookOpen, Brain, Trophy, ChevronRight, Loader2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface ProgressData {
    date: string
    dayName: string
    reviewed: number
    learned: number
}

export default function JLPTPrepPage() {
    const [progress, setProgress] = React.useState<ProgressData[]>([])
    const [loading, setLoading] = React.useState(true)
    const [stats, setStats] = React.useState({
        totalLearned: 0,
        streak: 0,
        todayReviewed: 0
    })

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch progress history
                const res = await fetch('/api/progress')
                const data: ProgressData[] = await res.json()
                setProgress(data)

                // Calculate stats
                // Accessing today's data (last element)
                const today = data[data.length - 1]

                // Fetch total learned/flashcard count separately if needed, 
                // for now using simple aggregation or mocked total
                const flashcardRes = await fetch('/api/flashcards')
                const flashcards = await flashcardRes.json()

                setStats({
                    totalLearned: flashcards.length, // Total saved words
                    streak: calculateStreak(data),
                    todayReviewed: today?.reviewed || 0
                })
            } catch (error) {
                console.error("Failed to fetch progress:", error)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    const calculateStreak = (data: ProgressData[]) => {
        let streak = 0
        // Iterate backwards from yesterday
        // If today has review, it counts, but strict streak usually checks consecutive days
        // Logic: Check if today has activity? If yes streak++, then check yesterday...
        // Simplified: Count consecutive days with >0 reviews from end
        for (let i = data.length - 1; i >= 0; i--) {
            if (data[i].reviewed > 0) streak++
            else break
        }
        return streak
    }

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#0a0a0f]">
                <Loader2 className="animate-spin text-pink-500 w-10 h-10" />
            </div>
        )
    }

    const todayProgress = (stats.todayReviewed / 20) * 100 // Daily goal: 20 words

    return (
        <div className="container px-4 py-8">
            <div className="mb-8 flex items-center gap-4">
                <Link href="/">
                    <Button variant="ghost" size="icon" className="rounded-full text-white hover:bg-white/10">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-white">JLPT Tayyorgarlik</h1>
                    <p className="text-muted-foreground">O'z bilimingizni oshiring va imtihonga tayyorlaning</p>
                </div>
            </div>

            {/* Progress Overview */}
            <div className="grid gap-6 md:grid-cols-3 mb-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6 rounded-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <BookOpen className="w-24 h-24" />
                    </div>
                    <h3 className="text-sm font-bold text-muted-foreground uppercase mb-1">Jami So'zlar</h3>
                    <p className="text-4xl font-bold text-white mb-2">{stats.totalLearned}</p>
                    <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-pink-500 h-full transition-all duration-1000" style={{ width: `${Math.min(100, (stats.totalLearned / 1000) * 100)}%` }} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Maqsad: 1000 ta so'z</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass-card p-6 rounded-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-5">
                        <Trophy className="w-24 h-24" />
                    </div>
                    <h3 className="text-sm font-bold text-muted-foreground uppercase mb-1">Haftalik Faollik</h3>
                    <p className="text-4xl font-bold text-white mb-2">{stats.streak} <span className="text-lg text-muted-foreground font-normal">kun streak</span></p>
                    <div className="h-32 w-full mt-4">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={progress}>
                                <XAxis
                                    dataKey="dayName"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#6b7280', fontSize: 10 }}
                                    dy={10}
                                />
                                <Tooltip
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                    contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px', color: '#fff' }}
                                />
                                <Bar dataKey="reviewed" radius={[4, 4, 0, 0]}>
                                    {progress.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.reviewed > 0 ? '#ec4899' : 'rgba(255,255,255,0.1)'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="glass-card p-6 rounded-2xl relative overflow-hidden bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/30"
                >
                    <h3 className="text-sm font-bold text-pink-300 uppercase mb-1">Bugungi Maqsad</h3>
                    <p className="text-2xl font-bold text-white mb-2">{stats.todayReviewed} / 20 ta so'z</p>
                    <div className="w-full bg-black/20 h-2 rounded-full overflow-hidden mb-4">
                        <div className="bg-pink-500 h-full transition-all duration-1000" style={{ width: `${Math.min(100, todayProgress)}%` }} />
                    </div>
                    <Link href="/flashcards">
                        <Button className="w-full bg-pink-500 hover:bg-pink-600 text-white border-none">
                            Mashqni Boshlash
                        </Button>
                    </Link>
                </motion.div>
            </div>

            {/* Quick Actions */}
            <h2 className="text-xl font-bold text-white mb-6">Mashq Qilish</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Link href="/flashcards" className="group">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="glass-card p-6 rounded-2xl h-full border border-white/10 hover:border-pink-500/50 transition-colors"
                    >
                        <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center mb-4 group-hover:bg-pink-500 text-pink-500 group-hover:text-white transition-colors">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
                            Flashcards
                            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                        </h3>
                        <p className="text-muted-foreground">
                            Yangi so'zlarni kartochkalar yordamida o'rganing va takrorlang.
                        </p>
                    </motion.div>
                </Link>

                <div className="group opacity-50 cursor-not-allowed">
                    <div className="glass-card p-6 rounded-2xl h-full border border-white/10">
                        <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 text-blue-500">
                            <Brain className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
                            Quiz Mode
                            <span className="text-xs bg-white/10 px-2 py-1 rounded text-muted-foreground">Tez orada</span>
                        </h3>
                        <p className="text-muted-foreground">
                            Bilimingizni turli xil testlar orqali sinab ko'ring.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

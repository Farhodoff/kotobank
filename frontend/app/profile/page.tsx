"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Users, Target, Calendar, Download, Flame, Trophy, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import confetti from "canvas-confetti"
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip } from "recharts"

export default function ProfilePage() {
    const [goalProgress, setGoalProgress] = React.useState(35)
    const maxGoal = 50

    const handleConfetti = () => {
        if (goalProgress >= maxGoal) return
        const newProgress = Math.min(goalProgress + 5, maxGoal)
        setGoalProgress(newProgress)

        if (newProgress === maxGoal) {
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ff2d55', '#3b82f6', '#ffffff']
            })
        }
    }

    const activityData = [
        { day: "Mon", count: 45 },
        { day: "Tue", count: 72 },
        { day: "Wed", count: 35 },
        { day: "Thu", count: 88 },
        { day: "Fri", count: 55 },
        { day: "Sat", count: 95 },
        { day: "Sun", count: 60 },
    ]

    return (
        <div className="container max-w-6xl py-10 px-4 space-y-8">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden"
            >
                {/* Animated Background Elements */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                    className="absolute -top-20 -right-20 w-64 h-64 bg-pink-500/10 rounded-[40%] blur-3xl"
                />
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute -bottom-20 -left-20 w-64 h-64 bg-blue-500/10 rounded-[40%] blur-3xl"
                />

                <div className="flex items-center gap-6 relative z-10">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="relative"
                    >
                        <div className="w-24 h-24 rounded-full border-4 border-pink-500/50 p-1 glow-primary">
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden flex items-center justify-center">
                                <Users className="w-12 h-12 text-white/80" />
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-pink-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                            PRO
                        </div>
                    </motion.div>

                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">Farhod Soyilov</h1>
                        <div className="flex gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1 text-pink-400">
                                <Target className="w-4 h-4" /> ALL LEVELS (N5-N1)
                            </span>
                            <span className="flex items-center gap-1 text-amber-400">
                                <Flame className="w-4 h-4 animate-pulse" /> 15 Day Streak
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3 relative z-10">
                    <Button variant="outline" className="glass hover:bg-white/10">Edit Profile</Button>
                    <Button className="bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90 transition-opacity">Learning Plan</Button>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Stats Column */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Activity Chart */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="glass-card rounded-2xl p-6"
                    >
                        <div className="flex justify-between items-end mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-white">Weekly Study Activity</h3>
                                <p className="text-sm text-muted-foreground">Words analyzed per day</p>
                            </div>
                            <div className="text-right">
                                <span className="text-3xl font-bold text-pink-500">540</span>
                                <p className="text-xs text-muted-foreground uppercase tracking-wider">Total Words</p>
                            </div>
                        </div>

                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={activityData}>
                                    <XAxis
                                        dataKey="day"
                                        stroke="#64748b"
                                        fontSize={12}
                                        tickLine={false}
                                        axisLine={false}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(13, 11, 20, 0.9)',
                                            border: '1px solid rgba(255,255,255,0.1)',
                                            borderRadius: '12px'
                                        }}
                                        cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                                    />
                                    <Bar
                                        dataKey="count"
                                        fill="#3b82f6"
                                        radius={[4, 4, 0, 0]}
                                        className="hover:opacity-80 transition-opacity cursor-pointer"
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* Recent Exports */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="glass-card rounded-2xl p-6"
                    >
                        <h3 className="text-xl font-bold text-white mb-4">Recent Exports</h3>
                        <div className="space-y-3">
                            {[
                                { title: "JLPT N2 Kanji Pack", date: "Oct 24, 2023", type: "Anki", color: "bg-blue-500" },
                                { title: "Reading Analysis - Bunpou", date: "Oct 21, 2023", type: "PDF", color: "bg-red-500" },
                                { title: "Commonly Confused Kanji", date: "Oct 18, 2023", type: "Anki", color: "bg-blue-500" },
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.3 + (i * 0.1) }}
                                    className="group flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 transition-all cursor-pointer"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={`w-10 h-10 rounded-lg ${item.color}/20 flex items-center justify-center`}>
                                            <Download className={`w-5 h-5 ${item.type === 'Anki' ? 'text-blue-400' : 'text-red-400'}`} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white group-hover:text-pink-400 transition-colors">{item.title}</h4>
                                            <p className="text-xs text-muted-foreground">{item.type} Format • {item.date}</p>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="group-hover:translate-x-1 transition-transform">
                                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                                    </Button>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-8">
                    {/* Mastery Progress */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="glass-card rounded-2xl p-6 text-center relative overflow-hidden"
                    >
                        <h3 className="text-lg font-bold text-white mb-6">N2 Mastery Progress</h3>

                        <div className="relative w-48 h-48 mx-auto mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                                <motion.circle
                                    cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                                    className="text-pink-500 drop-shadow-[0_0_10px_rgba(255,45,85,0.5)]"
                                    strokeDasharray={552}
                                    strokeDashoffset={552}
                                    animate={{ strokeDashoffset: 552 - (552 * 0.64) }}
                                    transition={{ duration: 2, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-black text-white">64%</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-widest">Vocabulary</span>
                            </div>
                        </div>

                        <div className="relative w-32 h-32 mx-auto">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/10" />
                                <motion.circle
                                    cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="8" fill="transparent"
                                    className="text-purple-500"
                                    strokeDasharray={351}
                                    strokeDashoffset={351}
                                    animate={{ strokeDashoffset: 351 - (351 * 0.42) }}
                                    transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
                                    strokeLinecap="round"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-white">42%</span>
                                <span className="text-[10px] text-muted-foreground uppercase">Grammar</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Daily Goal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="glass-card rounded-2xl p-6 bg-gradient-to-br from-indigo-900/40 to-black/40 border-indigo-500/20"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <Trophy className="w-5 h-5 text-yellow-400" />
                            <h3 className="text-lg font-bold text-white">Daily Goal</h3>
                        </div>

                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-300">Analyze 50 words</span>
                            <span className="font-bold text-white">{goalProgress}/50</span>
                        </div>

                        <div className="h-3 bg-white/10 rounded-full overflow-hidden mb-4">
                            <motion.div
                                className="h-full bg-gradient-to-r from-pink-500 to-yellow-500"
                                initial={{ width: 0 }}
                                animate={{ width: `${(goalProgress / 50) * 100}%` }}
                                transition={{ duration: 1 }}
                            />
                        </div>

                        <p className="text-xs text-gray-400 mb-4">
                            You&apos;re {50 - goalProgress} words away from completing today&apos;s goal!
                        </p>

                        <Button
                            onClick={handleConfetti}
                            disabled={goalProgress >= 50}
                            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold"
                        >
                            {goalProgress >= 50 ? "Goal Completed! 🎉" : "Simulate Progress (+5)"}
                        </Button>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Book, ChevronRight, Search } from "lucide-react"

interface GrammarPoint {
    grammar: string
    meaning: string
    example?: string
}

export default function GrammarPage() {
    const [grammarList, setGrammarList] = React.useState<GrammarPoint[]>([])
    const [loading, setLoading] = React.useState(true)

    React.useEffect(() => {
        fetch('http://localhost:8000/grammar?limit=100')
            .then(res => res.json())
            .then(data => {
                setGrammarList(data)
                setLoading(false)
            })
            .catch(err => console.error(err))
    }, [])

    return (
        <div className="container max-w-5xl py-10 px-4">
            <div className="mb-8 space-y-4">
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-blue-500"
                >
                    JLPT N2 Grammatika
                </motion.h1>
                <p className="text-muted-foreground">
                    Imtihon uchun muhim grammatik qoliplar va ularning o&apos;zbekcha tushuntirilishi.
                </p>
            </div>

            {loading ? (
                <div className="grid gap-4 md:grid-cols-2">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-24 glass-card rounded-xl animate-pulse bg-white/5" />
                    ))}
                </div>
            ) : (
                <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-2">
                    {grammarList.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="group glass-card p-6 rounded-xl hover:border-pink-500/50 transition-colors cursor-pointer relative overflow-hidden"
                        >
                            {/* Decorative faint background */}
                            <div className="absolute right-0 top-0 p-4 opacity-[0.03] pointer-events-none">
                                <Book className="w-32 h-32" />
                            </div>

                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-pink-400 transition-colors">
                                        {item.grammar}
                                    </h3>
                                    <p className="text-blue-200/80 font-medium mb-3">
                                        {item.meaning}
                                    </p>
                                    {item.example && (
                                        <div className="bg-black/30 p-3 rounded-lg border border-white/5 text-sm text-gray-300 italic">
                                            &quot;{item.example}&quot;
                                        </div>
                                    )}
                                </div>
                                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-pink-500 transition-colors" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    )
}

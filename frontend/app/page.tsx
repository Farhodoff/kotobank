"use client"

import * as React from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Sparkles, Play, BookOpen, Layers } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

interface Token {
    surface: string
    kana: string
    reading: string
    meaning: string
    is_vocab: boolean
}

interface Grammar {
    grammar: string
    meaning: string
    example?: string
}

interface AnalysisResult {
    tokens: Token[]
    vocab: Token[]
    grammar: Grammar[]
    stats: {
        total_tokens: number
        n2_count: number
        coverage: number
    }
}

export default function Dashboard() {
    const [text, setText] = React.useState("")
    const [analyzing, setAnalyzing] = React.useState(false)
    const [result, setResult] = React.useState<AnalysisResult | null>(null)

    const handleAnalyze = async () => {
        if (!text) {
            toast.error("Iltimos, matn kiriting!")
            return
        }
        setAnalyzing(true)
        try {
            const response = await fetch('http://localhost:8000/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            })
            const data = await response.json()
            setResult(data)
            toast.success("Tahlil yakunlandi!", {
                description: `${data.stats.n2_count} ta N2 so'zi topildi.`
            })
        } catch (error) {
            console.error("Analysis failed:", error)
            toast.error("Tahlil qilishda xatolik yuz berdi.")
        } finally {
            setAnalyzing(false)
        }
    }

    return (
        <div className="container px-4 py-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_350px]">
                {/* Main Content */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-2">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-blue-500">
                                Matn Tahlili
                            </span>
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Yapon tilidagi matnni kiriting va o&apos;zbekcha tarjimasi hamda grammatik tahlilini oling.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                        className="group relative"
                    >
                        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-pink-500/20 to-blue-500/20 opacity-50 blur-xl group-hover:opacity-75 transition-opacity duration-500" />
                        <div className="relative glass-card md:p-1 rounded-2xl overflow-hidden">
                            <textarea
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="Yaponcha matnni bu yerga joylashtiring (masalan: 私は日本語を勉強しています)..."
                                className="w-full min-h-[300px] bg-transparent p-6 text-lg outline-none placeholder:text-muted-foreground/50 resize-y text-foreground font-medium rounded-xl focus:bg-white/5 transition-colors"
                                spellCheck={false}
                            />
                            <div className="border-t border-white/10 p-4 flex items-center justify-between bg-black/20 backdrop-blur-md">
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" className="gap-2">
                                        <Play className="w-4 h-4 text-pink-500" />
                                        TTS
                                    </Button>
                                    <Button variant="ghost" size="sm" className="gap-2">
                                        <Layers className="w-4 h-4 text-blue-500" />
                                        Furigana
                                    </Button>
                                </div>
                                <Button
                                    onClick={handleAnalyze}
                                    disabled={analyzing}
                                    variant="glow"
                                    className="px-8 font-bold"
                                >
                                    {analyzing ? (
                                        <span className="flex items-center gap-2">
                                            <Sparkles className="w-4 h-4 animate-spin" /> Tahlil..
                                        </span>
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Tahlil qilish <Sparkles className="w-4 h-4" />
                                        </span>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </motion.div>

                    {/* Results Area */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: result ? 1 : 0.5 }}
                        className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
                    >
                        <div className="glass p-4 rounded-xl flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Level</p>
                                <p className="text-2xl font-bold text-pink-500">JLPT N5-N1</p>
                            </div>
                            <div className="h-10 w-10 rounded-full bg-pink-500/20 flex items-center justify-center">
                                <Layers className="h-5 w-5 text-pink-500" />
                            </div>
                        </div>
                        <div className="glass p-4 rounded-xl flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Tokens</p>
                                <p className="text-2xl font-bold text-blue-500">{result?.stats?.total_tokens || 0}</p>
                            </div>
                        </div>
                        <div className="glass p-4 rounded-xl flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">N2 Words</p>
                                <p className="text-2xl font-bold text-green-500">{result?.stats?.n2_count || 0}</p>
                            </div>
                        </div>
                        <div className="glass p-4 rounded-xl flex items-center justify-between">
                            <div>
                                <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Coverage</p>
                                <p className="text-2xl font-bold text-purple-500">{result?.stats?.coverage || 0}%</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Parsed Text Result */}
                    {result && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card rounded-xl p-8 leading-relaxed text-lg"
                        >
                            {result.tokens.map((token, i) => (
                                <span key={i} className="inline-block mx-0.5">
                                    {token.is_vocab ? (
                                        <ruby className="group relative cursor-pointer hover:bg-pink-500/20 rounded px-1 transition-colors">
                                            {token.surface}
                                            <rt className="text-blue-400 font-normal">{token.kana}</rt>
                                            <span className="invisible group-hover:visible absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[200px] p-2 bg-black/90 text-white text-xs rounded border border-white/10 z-50 pointer-events-none">
                                                {token.meaning}
                                            </span>
                                        </ruby>
                                    ) : (
                                        <span>{token.surface}</span>
                                    )}
                                </span>
                            ))}
                        </motion.div>
                    )}

                    {/* Topilgan So'zlar yangi bo'limi */}
                    {result && result.vocab && result.vocab.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white">Topilgan N2 So'zlar</h3>
                            <div className="grid gap-4 sm:grid-cols-2">
                                {result.vocab.map((word, i) => (
                                    <div key={i} className="glass p-4 rounded-xl flex items-center justify-between group hover:bg-white/5 transition-colors">
                                        <div>
                                            <p className="text-2xl font-bold text-white mb-1">{word.surface}</p>
                                            <p className="text-sm text-blue-400 font-medium">{word.reading}</p>
                                            <p className="text-muted-foreground">{word.meaning}</p>
                                        </div>
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            className="opacity-0 group-hover:opacity-100 transition-opacity"
                                            onClick={async () => {
                                                try {
                                                    const res = await fetch('/api/flashcards', {
                                                        method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                        body: JSON.stringify({
                                                            kanji: word.surface,
                                                            reading: word.reading,
                                                            meaning: word.meaning,
                                                            source: "Text Analysis"
                                                        })
                                                    })
                                                    if (res.ok) {
                                                        toast.success("Saqlandi!", { description: `${word.surface} flashcardlarga qo'shildi.` })
                                                    } else {
                                                        throw new Error("Failed to save")
                                                    }
                                                } catch (e) {
                                                    toast.error("Xatolik", { description: "Saqlashda muammo bo'ldi." })
                                                }
                                            }}
                                        >
                                            Saqlash
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Grammar Result */}
                    {result && result.grammar && result.grammar.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold text-white">Topilgan Grammatika</h3>
                            {result.grammar.map((g, i) => (
                                <div key={i} className="glass p-4 rounded-xl border-l-4 border-pink-500">
                                    <p className="text-pink-400 font-bold text-lg">{g.grammar}</p>
                                    <p className="text-gray-300">{g.meaning}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="glass-card rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <BookOpen className="w-32 h-32 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <BookOpen className="w-5 h-5 text-pink-500" />
                            Kontekstual lug&apos;at
                        </h3>

                        <div className="space-y-6 relative z-10">
                            <div>
                                <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Gap Tahlili</h4>
                                <p className="italic text-muted-foreground text-sm">
                                    &quot;Men hozir yapon tilini o&apos;rganyapman.&quot; - Ushbu gapda davomiy zamon (te-iru) qo&apos;llanilgan.
                                </p>
                            </div>

                            <div>
                                <h4 className="text-xs font-bold text-muted-foreground uppercase mb-2">Tegishli Kanji</h4>
                                <div className="flex gap-2">
                                    {["学", "習", "語", "強"].map((k) => (
                                        <div key={k} className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-bold text-lg hover:bg-pink-500/20 hover:border-pink-500/50 cursor-pointer transition-colors">
                                            {k}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Button className="w-full" variant="outline">
                                To&apos;liq lug&apos;atga o&apos;tish
                            </Button>
                        </div>
                    </div>

                    <div className="glass-card rounded-xl p-6 bg-gradient-to-br from-blue-900/20 to-black/40">
                        <h3 className="text-lg font-bold mb-2">JLPT Tayyorgarlik</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            N2 darajadagi yangi so&apos;zlarni kundalik flashcardlaringizga qo&apos;shing.
                        </p>
                        <Link href="/jlpt-prep">
                            <Button variant="secondary" className="w-full font-bold">
                                Boshlash
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

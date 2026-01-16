"use client"

import { motion } from "framer-motion"
import { Github, Twitter, Linkedin, Mail, Heart, Code2, Zap, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AboutPage() {
    return (
        <div className="container px-4 py-16 max-w-5xl mx-auto space-y-20">

            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center space-y-6"
            >
                <h1 className="text-5xl md:text-7xl font-black bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 pb-2">
                    JishouZ Haqida
                </h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Bizning missiyamiz — sun&apos;iy intellekt texnologiyalari yordamida har bir o&apos;zbekistonlik uchun yapon tilini o&apos;rganishni oson, qiziqarli va samarali qilish.
                </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    {
                        icon: <Zap className="w-8 h-8 text-yellow-400" />,
                        title: "Tezkor Tahlil",
                        desc: "Fugashi va zamonaviy NLP texnologiyalari yordamida matnni soniyalar ichida morfologik tahlil qilish."
                    },
                    {
                        icon: <Code2 className="w-8 h-8 text-blue-400" />,
                        title: "Open Source",
                        desc: "Loyiha ochiq kodli bo'lib, har bir dasturchi o'z hissasini qo'shishi va rivojlantirishi mumkin."
                    },
                    {
                        icon: <Globe className="w-8 h-8 text-pink-400" />,
                        title: "O'zbek Tilida",
                        desc: "Yapon tilini N5 dan N1 gacha to'liq o'zbek tilidagi tushuntirish va misollar bilan o'rganish imkoniyati."
                    }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-card p-8 rounded-2xl border border-white/5 hover:border-pink-500/30 transition-colors"
                    >
                        <div className="mb-4 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center">
                            {item.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-muted-foreground">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            {/* Developer Profile */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl p-10 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center gap-10"
            >
                <div className="absolute top-0 right-0 p-32 bg-pink-600/20 blur-[100px] rounded-full" />

                <div className="relative">
                    <div className="w-40 h-40 rounded-full border-4 border-pink-500/30 p-1">
                        <img
                            src="https://github.com/shadcn.png"
                            alt="Developer"
                            className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                        />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-[#0d0b14]" />
                </div>

                <div className="relative z-10 space-y-4 max-w-lg">
                    <div>
                        <h2 className="text-3xl font-bold text-white">Farhod Soyilov</h2>
                        <p className="text-pink-400 font-medium">Full Stack Developer & Creator</p>
                    </div>
                    <p className="text-gray-300">
                        &quot;Men tillarni texnologiya orqali o&apos;rganishni inqilob qilishga ishonaman. JishouZ bu shunchaki loyiha emas, bu ta&apos;lim kelajagiga qo&apos;shilgan kichik hissa.&quot;
                    </p>

                    <div className="flex gap-4 justify-center md:justify-start pt-2">
                        <Link href="https://github.com/Farhodoff" target="_blank">
                            <Button variant="ghost" size="icon" className="hover:text-pink-500 hover:bg-pink-500/10"><Github /></Button>
                        </Link>
                        <Link href="https://www.linkedin.com/in/farhod-soyilov/" target="_blank">
                            <Button variant="ghost" size="icon" className="hover:text-blue-600 hover:bg-blue-600/10"><Linkedin /></Button>
                        </Link>
                        <Link href="mailto:fsoyilov@gmail.com">
                            <Button variant="ghost" size="icon" className="hover:text-yellow-400 hover:bg-yellow-400/10"><Mail /></Button>
                        </Link>
                    </div>
                </div>
            </motion.div>

            {/* Footer */}
            <div className="text-center pt-10 border-t border-white/5">
                <p className="text-muted-foreground flex items-center justify-center gap-2">
                    Made with <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" /> in Uzbekistan
                </p>
                <p className="text-xs text-muted-foreground mt-2">© 2024 JishouZ Inc. All rights reserved.</p>
            </div>

        </div>
    )
}

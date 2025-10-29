"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { motion, useDragControls } from "framer-motion"
import { X, Minimize2, MessageCircle, Wand2, RefreshCcw } from "lucide-react"
import Image from "next/image"
import { cn } from "@/lib/utils"

const foxVariants = [
    "/images/fox/fox1.svg",
    "/images/fox/fox2.svg",
    "/images/fox/fox3.svg",
]

const tipsBySection: Record<string, string[]> = {
    hero: [
        "Вітаю! Я лисичка Smart.on. Шукаєш швидкий ремонт?",
        "Натисни \"Замовити ремонт\" — заповниш форму за 30 секунд",
    ],
    services: [
        "Тут знайдеш популярні послуги. Є питання — питай!",
        "Наведись на картку — побачиш деталі",
    ],
    prices: [
        "Ціни орієнтовні — натисни \"Уточнити вартість\"",
        "Модель пристрою впливає на ціну",
    ],
    about: [
        "10+ років досвіду — надійно як у мене хвіст!",
    ],
    "contact-form": [
        "Залиши контакт — ми передзвонимо найближчим часом",
        "Телефон автоматично форматується для зручності",
    ],
    location: [
        "Можеш одразу прокласти маршрут у Google Maps",
    ],
    faq: [
        "Є питання? Перевір спочатку FAQ — відповідь може бути тут",
    ],
}

function useActiveSection() {
    const [active, setActive] = useState<string>("hero")
    useEffect(() => {
        const ids = Object.keys(tipsBySection)
        const observers: IntersectionObserver[] = []
        ids.forEach((id) => {
            const el = document.getElementById(id)
            if (!el) return
            const obs = new IntersectionObserver(
                (entries) => {
                    entries.forEach((e) => {
                        if (e.isIntersecting) setActive(id)
                    })
                },
                { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] }
            )
            obs.observe(el)
            observers.push(obs)
        })
        return () => observers.forEach((o) => o.disconnect())
    }, [])
    return active
}

export default function FoxGuide() {
    const [minimized, setMinimized] = useState(false)
    const [hidden, setHidden] = useState(false)
    const [tipIndex, setTipIndex] = useState(0)
    const [styleIndex, setStyleIndex] = useState(0)
    const active = useActiveSection()
    const tips = useMemo(() => tipsBySection[active] ?? ["Готовий допомогти!"], [active])
    const controls = useDragControls()
    const containerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        const savedMin = localStorage.getItem("fox_minimized")
        const savedHidden = localStorage.getItem("fox_hidden")
        const savedStyle = localStorage.getItem("fox_style")
        setMinimized(savedMin === "1")
        setHidden(savedHidden === "1")
        if (savedStyle) setStyleIndex(Number(savedStyle) % foxVariants.length)
    }, [])

    useEffect(() => {
        setTipIndex(0)
    }, [active])

    if (hidden) return null

    return (
        <motion.div
            ref={containerRef}
            className="fixed z-50 bottom-6 right-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            role="complementary"
            aria-label="Fox guide assistant"
        >
            <motion.div
                className={cn(
                    "relative rounded-2xl border border-gray-800/60 bg-[#0B0B13]/80 backdrop-blur-md shadow-xl",
                    minimized ? "p-3" : "p-4"
                )}
                drag
                dragElastic={0.2}
                dragMomentum={false}
                dragControls={controls}
                dragListener={true}
                whileDrag={{ scale: 1.02 }}
            >
                <div className="flex items-center gap-3">
                    <motion.div
                        className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#6A0DAD] to-[#2266FF] overflow-hidden"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                        aria-hidden
                    >
                        <Image
                            src={foxVariants[styleIndex]}
                            alt="Fox mascot"
                            width={44}
                            height={44}
                            priority
                        />
                    </motion.div>

                    {!minimized && (
                        <div className="max-w-[260px] md:max-w-[320px]">
                            <motion.div
                                key={`${active}-${tipIndex}`}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25 }}
                                className="text-sm md:text-base text-gray-200 leading-snug"
                            >
                                {tips[tipIndex]}
                            </motion.div>
                            {tips.length > 1 && (
                                <div className="mt-2 flex items-center gap-2">
                                    <button
                                        onClick={() => setTipIndex((i) => (i - 1 + tips.length) % tips.length)}
                                        className="text-xs text-gray-400 hover:text-white transition-colors"
                                        aria-label="Попередня підказка"
                                    >
                                        ◀
                                    </button>
                                    <div className="h-1 flex-1 bg-gray-800 rounded">
                                        <motion.div
                                            className="h-1 rounded bg-gradient-to-r from-[#6A0DAD] to-[#2266FF]"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${((tipIndex + 1) / tips.length) * 100}%` }}
                                            transition={{ duration: 0.25 }}
                                        />
                                    </div>
                                    <button
                                        onClick={() => setTipIndex((i) => (i + 1) % tips.length)}
                                        className="text-xs text-gray-400 hover:text-white transition-colors"
                                        aria-label="Наступна підказка"
                                    >
                                        ▶
                                    </button>
                                </div>
                            )}

                            <div className="mt-3 flex items-center gap-2 opacity-80">
                                <Wand2 className="w-3.5 h-3.5 text-primary" />
                                <span className="text-[11px] text-gray-400">
                                    Поради змінюються залежно від секції: {active}
                                </span>
                            </div>
                        </div>
                    )}

                    <div className="ml-2 flex items-center gap-1">
                        <button
                            onClick={() => {
                                const nextStyle = (styleIndex + 1) % foxVariants.length
                                setStyleIndex(nextStyle)
                                localStorage.setItem("fox_style", String(nextStyle))
                            }}
                            className="p-2 rounded-md hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                            aria-label="Змінити стиль лисички"
                            title="Змінити стиль"
                        >
                            <RefreshCcw className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => {
                                const next = !minimized
                                setMinimized(next)
                                localStorage.setItem("fox_minimized", next ? "1" : "0")
                            }}
                            className="p-2 rounded-md hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                            aria-label={minimized ? "Розгорнути помічника" : "Згорнути помічника"}
                            title={minimized ? "Розгорнути" : "Згорнути"}
                        >
                            {minimized ? <MessageCircle className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                        </button>
                        <button
                            onClick={() => {
                                setHidden(true)
                                localStorage.setItem("fox_hidden", "1")
                            }}
                            className="p-2 rounded-md hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                            aria-label="Сховати помічника"
                            title="Сховати"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {!minimized && (
                    <motion.div
                        className="absolute -z-10 right-3 bottom-3 blur-2xl opacity-40"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.4 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        aria-hidden
                    >
                        <div className="w-28 h-28 rounded-full gradient-purple-blue" />
                    </motion.div>
                )}
            </motion.div>
        </motion.div>
    )
}

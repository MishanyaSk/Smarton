"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function Header() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: "smooth" })
        }
    }

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-[#0B0B13]/95 backdrop-blur-md shadow-lg"
                    : "bg-transparent"
                }`}
        >
            <nav className="container mx-auto px-4 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => scrollToSection("hero")}
                        className="text-2xl font-bold text-white hover:text-primary transition-colors"
                    >
                        Smart.on
                    </button>
                    <div className="hidden md:flex items-center gap-8">
                        <button
                            onClick={() => scrollToSection("services")}
                            className="text-white hover:text-primary transition-colors"
                        >
                            Послуги
                        </button>
                        <button
                            onClick={() => scrollToSection("about")}
                            className="text-white hover:text-primary transition-colors"
                        >
                            Про нас
                        </button>
                        <button
                            onClick={() => scrollToSection("prices")}
                            className="text-white hover:text-primary transition-colors"
                        >
                            Ціни
                        </button>
                        <button
                            onClick={() => scrollToSection("location")}
                            className="text-white hover:text-primary transition-colors"
                        >
                            Контакти
                        </button>
                        <button
                            onClick={() => scrollToSection("location")}
                            className="text-white hover:text-primary transition-colors"
                        >
                            Як нас знайти
                        </button>
                        <Button
                            onClick={() => scrollToSection("contact-form")}
                            className="bg-primary hover:bg-primary/90"
                        >
                            Замовити ремонт
                        </Button>
                    </div>
                    <Button
                        onClick={() => scrollToSection("contact-form")}
                        className="md:hidden bg-primary hover:bg-primary/90"
                        size="sm"
                    >
                        Замовити
                    </Button>
                </div>
            </nav>
        </header>
    )
}


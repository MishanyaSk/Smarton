"use client"

import { Instagram, MessageCircle } from "lucide-react"

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#151521] border-t border-gray-800 py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">Smart.on</h3>
            <p className="text-gray-400">
              Професійний ремонт електроніки з гарантією
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Швидкі посилання</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Послуги
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("prices")}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Ціни
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-400 hover:text-primary transition-colors"
                >
                  Про нас
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Контакти</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="tel:+380000000000"
                  className="hover:text-primary transition-colors"
                >
                  +38 (000) 000-0000
                </a>
              </li>
              <li>вул. Прикладова, 1</li>
              <li>м. Івано-Франківськ</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Соціальні мережі</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/smart.on"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://t.me/smarton"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label="Telegram"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            © {currentYear} Smart.on. Всі права захищені.
          </p>
        </div>
      </div>
    </footer>
  )
}


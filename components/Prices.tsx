"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const priceItems = [
  { service: "Діагностика", price: "від 200 ₴" },
  { service: "Заміна скла телефону", price: "від 800 ₴" },
  { service: "Прошивка Android/iOS", price: "від 500 ₴" },
  { service: "Заміна батареї", price: "від 600 ₴" },
  { service: "Ремонт ноутбука", price: "від 1000 ₴" },
  { service: "Чистка від пилу", price: "від 400 ₴" },
]

export default function Prices() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="prices" className="py-24 bg-[#0B0B13]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ціни
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Орієнтовні ціни на популярні послуги
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-[#151521] rounded-xl border border-gray-800 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
              {priceItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex justify-between items-center py-4 px-6 bg-[#0B0B13] rounded-lg border border-gray-800"
                >
                  <span className="text-white font-medium">{item.service}</span>
                  <span className="text-primary font-bold">{item.price}</span>
                </motion.div>
              ))}
            </div>
            <div className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-gray-800">
              <p className="text-gray-400 text-center mb-4">
                * Точна ціна залежить від моделі пристрою та складності роботи
              </p>
              <div className="flex justify-center">
                <Button
                  onClick={() => scrollToSection("contact-form")}
                  className="bg-primary hover:bg-primary/90"
                >
                  Уточнити вартість
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


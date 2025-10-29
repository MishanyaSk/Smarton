"use client"

import { motion } from "framer-motion"
import { Shield, Zap, Package, DollarSign } from "lucide-react"

const advantages = [
  {
    icon: Shield,
    title: "Гарантія",
    description: "Надаємо гарантію на всі види робіт та запчастини",
  },
  {
    icon: Zap,
    title: "Швидкі строки",
    description: "Більшість ремонтів виконуємо в день звернення",
  },
  {
    icon: Package,
    title: "Оригінальні запчастини",
    description: "Використовуємо лише якісні оригінальні та сертифіковані запчастини",
  },
  {
    icon: DollarSign,
    title: "Прозорі ціни",
    description: "Фіксовані ціни без прихованих доплат, попередня згода на всі роботи",
  },
]

export default function Advantages() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#0B0B13] to-[#151521]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Переваги Smart.on
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {advantage.title}
                </h3>
                <p className="text-gray-400">
                  {advantage.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


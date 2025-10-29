"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#151521] to-[#0B0B13]">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Про нас
            </h2>
            <div className="space-y-4 text-gray-300 text-lg">
              <p>
                Smart.on — це сервісний центр з багаторічним досвідом роботи в сфері
                ремонту електроніки. Наша команда кваліфікованих майстрів надає
                професійні послуги з ремонту телефонів, планшетів, ноутбуків та іншої техніки.
              </p>
              <p>
                Ми працюємо понад 10 років і за цей час відновили до робочого стану
                тисячі пристроїв. Наша мета — швидко, якісно та з гарантією повернути
                вашу техніку до життя.
              </p>
              <p>
                Використовуємо лише оригінальні та сертифіковані запчастини, маємо
                сучасне обладнання для діагностики та ремонту, а також забезпечуємо
                прозорість у ціноутворенні.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] rounded-xl overflow-hidden border border-gray-800"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
              <p className="text-gray-400 text-center px-8">
                Фото/ілюстрація сервісного центру
                <br />
                (розмістіть зображення в /public/images/about.jpg)
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


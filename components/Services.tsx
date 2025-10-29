"use client"

import { motion } from "framer-motion"
import { 
  Smartphone, 
  Wrench, 
  Laptop, 
  Monitor, 
  Battery, 
  Wind
} from "lucide-react"

const services = [
  {
    icon: Smartphone,
    title: "Ремонт телефонів",
    description: "Ремонт всіх моделей смартфонів: заміна екранів, батарей, портів зарядки, динаміків",
  },
  {
    icon: Wrench,
    title: "Прошивка/скидання паролів",
    description: "Прошивка Android/iOS, розблокування телефонів, скидання паролів і обхід блокувань",
  },
  {
    icon: Laptop,
    title: "Ремонт ноутбуків",
    description: "Діагностика, ремонт материнських плат, заміна клавіатур, очищення від пилу",
  },
  {
    icon: Monitor,
    title: "Заміна екранів",
    description: "Професійна заміна екранів на телефонах, планшетах та ноутбуках",
  },
  {
    icon: Battery,
    title: "Заміна батарей",
    description: "Заміна зношених акумуляторів на оригінальні та якісні аналогі",
  },
  {
    icon: Wind,
    title: "Чистка/охолодження",
    description: "Професійне очищення техніки від пилу, заміна термопасти, оптимізація охолодження",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0B0B13]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Наші послуги
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Комплексний ремонт та обслуговування електроніки
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-[#151521] rounded-xl p-6 border border-gray-800 hover:border-primary transition-all duration-300 cursor-pointer group"
              >
                <div className="bg-gradient-to-br from-primary to-secondary p-4 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-400">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


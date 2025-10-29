"use client"

import { motion } from "framer-motion"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "Скільки триває ремонт?",
    answer:
      "Більшість ремонтів ми виконуємо в день звернення. Складніші випадки можуть зайняти 2-3 дні, про що ми завжди попереджаємо клієнта наперед.",
  },
  {
    question: "Яка гарантія на ремонт?",
    answer:
      "Ми надаємо гарантію на всі види робіт та запчастини. Термін гарантії залежить від виду ремонту, зазвичай це від 1 до 6 місяців. Деталі завжди обговорюємо з клієнтом перед початком робіт.",
  },
  {
    question: "Скільки коштує діагностика?",
    answer:
      "Діагностика коштує від 200 ₴. Якщо ви вирішите виконати ремонт у нас, вартість діагностики зараховується в загальну суму ремонту.",
  },
  {
    question: "Чи зберігаються дані клієнта під час ремонту?",
    answer:
      "Ми робимо все можливе для збереження ваших даних, однак у деяких випадках (особливо при прошивці або заміні компонентів) є ризик втрати даних. Рекомендуємо робити резервну копію перед передачею пристрою на ремонт. Ми попереджаємо про всі можливі ризики перед початком робіт.",
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-[#0B0B13]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Поширені питання
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Відповіді на питання, які нам найчастіше задають
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-gray-800"
              >
                <AccordionTrigger className="text-white hover:text-primary text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}


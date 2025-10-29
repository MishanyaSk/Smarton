"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    device: "",
    description: "",
    consent: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const formatPhone = (value: string) => {
    const numbers = value.replace(/\D/g, "")
    if (numbers.length <= 10) {
      if (numbers.length <= 3) return numbers
      if (numbers.length <= 6)
        return `+38 (${numbers.slice(0, 3)}) ${numbers.slice(3)}`
      return `+38 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6)}`
    }
    return `+38 (${numbers.slice(0, 3)}) ${numbers.slice(3, 6)}-${numbers.slice(6, 10)}`
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Fake submit for demo
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: "",
        phone: "",
        device: "",
        description: "",
        consent: false,
      })
    }, 3000)
  }

  return (
    <section id="contact-form" className="py-24 bg-[#0B0B13]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Замовити ремонт
            </h2>
            <p className="text-xl text-gray-400">
              Заповніть форму і ми зв'яжемося з вами найближчим часом
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-green-500/20 border border-green-500 rounded-xl p-8 text-center"
            >
              <p className="text-green-400 text-xl font-bold mb-2">
                Заявку прийнято!
              </p>
              <p className="text-gray-300">
                Наш менеджер зв'яжеться з вами найближчим часом.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-white mb-2 block">
                  Ім'я
                </Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-[#151521] border-gray-800 text-white"
                  placeholder="Ваше ім'я"
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-white mb-2 block">
                  Телефон
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: formatPhone(e.target.value),
                    })
                  }
                  className="bg-[#151521] border-gray-800 text-white"
                  placeholder="+38 (000) 000-0000"
                />
              </div>

              <div>
                <Label htmlFor="device" className="text-white mb-2 block">
                  Пристрій/модель
                </Label>
                <Input
                  id="device"
                  type="text"
                  required
                  value={formData.device}
                  onChange={(e) =>
                    setFormData({ ...formData, device: e.target.value })
                  }
                  className="bg-[#151521] border-gray-800 text-white"
                  placeholder="Наприклад: iPhone 13 Pro"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-white mb-2 block">
                  Опис проблеми
                </Label>
                <Textarea
                  id="description"
                  required
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="bg-[#151521] border-gray-800 text-white min-h-[120px]"
                  placeholder="Опишіть, що сталося з пристроєм..."
                />
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="consent"
                  required
                  checked={formData.consent}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, consent: checked === true })
                  }
                />
                <Label
                  htmlFor="consent"
                  className="text-gray-400 text-sm cursor-pointer"
                >
                  Я погоджуюсь на обробку персональних даних
                </Label>
              </div>

              <Button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-lg py-6"
                size="lg"
              >
                Відправити заявку
              </Button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}


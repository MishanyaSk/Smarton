"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, Instagram, MessageCircle } from "lucide-react"

const coordinates = {
  lat: 48.9226,
  lng: 24.7111,
}

const googleMapsUrl = `https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}`

export default function Location() {
  return (
    <section id="location" className="py-24 bg-gradient-to-b from-[#0B0B13] to-[#151521]">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Як нас знайти
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="h-[500px] rounded-xl overflow-hidden border border-gray-800">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${coordinates.lat},${coordinates.lng}&output=embed&zoom=15`}
              ></iframe>
            </div>
            <div className="mt-4">
              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90"
              >
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Прокласти маршрут
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="bg-[#151521] rounded-xl p-6 border border-gray-800">
              <h3 className="text-2xl font-bold text-white mb-6">
                Контактна інформація
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Телефон</p>
                    <a
                      href="tel:+380000000000"
                      className="text-white hover:text-primary transition-colors"
                    >
                      +38 (000) 000-0000
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Адреса</p>
                    <p className="text-white">
                      вул. Прикладова, 1
                      <br />
                      м. Івано-Франківськ
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Instagram className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Instagram</p>
                    <a
                      href="https://instagram.com/smart.on"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-primary transition-colors"
                    >
                      @smart.on
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MessageCircle className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-400 text-sm mb-1">Telegram</p>
                    <a
                      href="https://t.me/smarton"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-primary transition-colors"
                    >
                      @smarton
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}


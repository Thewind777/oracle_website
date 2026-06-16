import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '@/lib/utils'

const WHATSAPP_NUMBER = '2180923332345'
const WHATSAPP_MESSAGE = 'مرحباً أورانوس، أود الحصول على استشارة مجانية'

export function FinalCTA() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 g-burnt-orange" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-uranus-orange/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-uranus-dark/30 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            style={{ textShadow: '0 2px 40px rgba(0,0,0,0.3)' }}
          >
            ابدأ رحلتك التسويقية اليوم
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto"
        >
          دعنا نساعدك في الوصول إلى عملاء أكثر ونمو عملك. استشارتك الأولى مجانية!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#campaign-request"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#campaign-request')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-white text-uranus-orange px-8 py-4 rounded-sm font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            اطلب استشارتك المجانية
            <ArrowLeft className="w-5 h-5" />
          </a>
          <a
            href={getWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <MessageCircle className="w-5 h-5" />
            تواصل عبر واتساب
          </a>
        </motion.div>
      </div>
    </section>
  )
}

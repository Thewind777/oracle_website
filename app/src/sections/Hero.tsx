import { motion } from 'framer-motion'
import { ParticleSystem } from '@/components/three/ParticleSystem'
import { getWhatsAppLink } from '@/lib/utils'

const WHATSAPP_NUMBER = '2180923332345'
const WHATSAPP_MESSAGE = 'مرحباً أورانوس، أود الاستفسار عن خدمات الإعلانات الممولة'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  },
}

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Particle Background */}
      <ParticleSystem particleCount={2500} color="#ff6b00" />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="mb-6">
          <img
            src="/assets/asset_1.png"
            alt="أورانوس"
            className="w-24 h-24 md:w-32 md:h-32 mx-auto object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight text-balance"
          style={{ textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}
        >
          حوّل متابعيك إلى{' '}
          <span className="text-uranus-orange">عملاء حقيقيين</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-white/85 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          نساعد الشركات والمتاجر الليبية على زيادة الوصول والتفاعل والحصول على
          المزيد من الرسائل والعملاء من خلال حملات إعلانية ممولة مدروسة.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#campaign-request"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector('#campaign-request')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="bg-uranus-orange text-white px-8 py-4 rounded-sm font-bold text-lg hover:shadow-orange-glow-lg transition-all duration-300 hover:scale-[1.02] w-full sm:w-auto"
          >
            ابدأ حملتك الآن
          </a>
          <a
            href={getWhatsAppLink(WHATSAPP_NUMBER, WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white px-8 py-4 rounded-sm font-bold text-lg hover:bg-white/10 transition-all duration-300 w-full sm:w-auto"
          >
            تحدث معنا عبر واتساب
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1.5 h-3 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}

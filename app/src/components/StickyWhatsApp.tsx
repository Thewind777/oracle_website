import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '@/lib/utils'

const PHONE = '2180923332345'
const DEFAULT_MESSAGE = 'مرحباً أورانوس، أود الاستفسار عن خدمات الإعلانات الممولة'

export function StickyWhatsApp() {
  return (
    <motion.a
      href={getWhatsAppLink(PHONE, DEFAULT_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 left-6 z-50 w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-whatsapp hover:shadow-whatsapp-lg transition-shadow duration-300"
      aria-label="تواصل عبر واتساب"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 text-white fill-white" />
    </motion.a>
  )
}

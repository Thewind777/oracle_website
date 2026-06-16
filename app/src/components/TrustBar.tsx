import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

const trustItems = [
  'متخصصون في السوق الليبي',
  'دعم مباشر عبر واتساب',
  'باقات واضحة وأسعار معلنة',
  'استهداف دقيق للعملاء',
]

function Bubble({ size, left, duration, delay }: {
  size: number
  left: number
  duration: number
  delay: number
}) {
  return (
    <span
      className="absolute rounded-full opacity-20 pointer-events-none"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        left: `${left}%`,
        bottom: '-160px',
        background: '#ff6c00',
        animation: `float ${duration}s linear ${delay}s infinite`,
      }}
    />
  )
}

export function TrustBar() {
  const bubbles = useMemo(() => {
    const sizes = [10, 15, 20, 26, 38, 42, 54, 67, 74, 88]
    return Array.from({ length: 50 }, (_, i) => ({
      id: i,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      left: Math.random() * 100,
      duration: 1 + Math.random() * 23,
      delay: -Math.random() * 30,
    }))
  }, [])

  return (
    <section className="relative bg-uranus-orange overflow-hidden py-8 md:py-12">
      {/* CSS for float animation */}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>

      {/* Bubbles */}
      {bubbles.map((bubble) => (
        <Bubble key={bubble.id} {...bubble} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <CheckCircle className="w-6 h-6 text-white flex-shrink-0" />
              <span className="text-white font-medium text-sm md:text-base">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

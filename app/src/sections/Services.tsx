import { motion } from 'framer-motion'

const services = [
  {
    id: 'ads',
    title: 'الإعلانات الممولة',
    description: 'إدارة حملات إعلانية ممولة على فيسبوك وإنستغرام للوصول إلى العملاء المناسبين.',
    icon: '/assets/service-ads.png',
  },
  {
    id: 'content',
    title: 'كتابة المحتوى',
    description: 'كتابة منشورات وإعلانات احترافية تجذب انتباه جمهورك.',
    icon: '/assets/service-content.png',
  },
  {
    id: 'design',
    title: 'التصميم الجرافيكي',
    description: 'تصميم منشورات وإعلانات جذابة بصريًا تبرز علامتك التجارية.',
    icon: '/assets/service-design.png',
  },
  {
    id: 'photo',
    title: 'التصوير الدعائي',
    description: 'تصوير احترافي للمنتجات والخدمات يعرضها بأفضل صورة.',
    icon: '/assets/service-photo.png',
  },
  {
    id: 'usdt',
    title: 'بيع وشراء USDT',
    description: 'خدمة شراء وبيع عملة USDT بسهولة وأمان.',
    icon: '/assets/service-usdt.png',
  },
  {
    id: 'consulting',
    title: 'استشارات تسويقية',
    description: 'استشارات مخصصة لتحسين استراتيجيتك التسويقية الرقمية.',
    icon: '/assets/service-consulting.png',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  }),
}

export function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-uranus-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-uranus-dark mb-4">
            خدماتنا
          </h2>
          <p className="text-uranus-gray text-lg max-w-xl mx-auto">
            نقدم مجموعة متكاملة من الخدمات التسويقية لمساعدة عملك على النمو
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group border border-uranus-gray/30 rounded-sm p-6 bg-white/50 hover:border-uranus-orange/50 hover:bg-white transition-all duration-300 hover:shadow-lg"
            >
              {/* Icon */}
              <div className="w-16 h-16 mb-4 rounded-full bg-uranus-orange/10 flex items-center justify-center group-hover:bg-uranus-orange/20 transition-colors duration-300">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-uranus-dark mb-2 group-hover:text-uranus-orange transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-uranus-text-secondary leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

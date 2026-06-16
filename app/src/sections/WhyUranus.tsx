import { motion } from 'framer-motion'
import {
  Target,
  Clock,
  DollarSign,
  Headphones,
  BarChart3,
  MapPin,
} from 'lucide-react'

const benefits = [
  {
    icon: MapPin,
    title: 'فهم للسوق الليبي',
    description: 'نحن نفهم خصوصيات السوق الليبي ونعرف كيف نوصل رسالتك للجمهور المناسب.',
  },
  {
    icon: Target,
    title: 'استهداف دقيق',
    description: 'نستخدم أدوات متقدمة لاستهداف العملاء المحتملين حسب الموقع والاهتمامات والسلوك.',
  },
  {
    icon: Clock,
    title: 'متابعة مستمرة',
    description: 'نراقب أداء حملاتك على مدار الساعة ونعدل لتحقيق أفضل النتائج.',
  },
  {
    icon: DollarSign,
    title: 'أسعار واضحة',
    description: 'لا يوجد أسعار خفية. كل التكاليف واضحة ومعلنة مسبقاً قبل البدء.',
  },
  {
    icon: Headphones,
    title: 'دعم مباشر',
    description: 'فريقنا متواجد للرد على استفساراتك عبر واتساب في أي وقت.',
  },
  {
    icon: BarChart3,
    title: 'تقارير مبسطة',
    description: 'تقارير أداء واضحة ومفهومة تظهر لك النتائج بشكل مباشر.',
  },
]

export function WhyUranus() {
  return (
    <section className="py-16 md:py-24 bg-uranus-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-uranus-dark mb-4">
            لماذا أورانوس؟
          </h2>
          <p className="text-uranus-gray text-lg max-w-xl mx-auto">
            ما يميزنا عن غيرنا في سوق الإعلانات الممولة
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                delay: i * 0.1,
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1] as const,
              }}
              className="group border border-uranus-gray/20 rounded-sm p-6 bg-white hover:border-uranus-orange/40 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-14 h-14 mb-4 rounded-full bg-uranus-orange/10 flex items-center justify-center group-hover:bg-uranus-orange/20 transition-colors duration-300">
                <benefit.icon className="w-7 h-7 text-uranus-orange" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-uranus-dark mb-2 group-hover:text-uranus-orange transition-colors duration-300">
                {benefit.title}
              </h3>

              {/* Description */}
              <p className="text-uranus-text-secondary text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

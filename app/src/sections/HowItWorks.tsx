import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'املأ الطلب',
    description: 'املأ نموذج الطلب أو تواصل معنا مباشرة عبر واتساب.',
  },
  {
    number: '02',
    title: 'نفهم عملك',
    description: 'نتحدث معك لفهم نشاطك التجاري وجمهورك المستهدف.',
  },
  {
    number: '03',
    title: 'نجهز الحملة',
    description: 'نصمم ونعد حملتك الإعلانية بعناية واحترافية.',
  },
  {
    number: '04',
    title: 'نطلق ونراقب',
    description: 'نطلق الحملة ونراقب أداءها بشكل مستمر.',
  },
  {
    number: '05',
    title: 'تصلك النتائج',
    description: 'تصلك الرسائل والعملاء — نجاحك هو نجاحنا.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 md:py-24 bg-uranus-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            كيف نعمل
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            عملية بسيطة وواضحة من البداية حتى النتائج
          </p>
        </motion.div>

        {/* Timeline - Desktop Horizontal */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-[3rem] right-0 left-0 h-0.5 bg-uranus-gray/30">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="h-full bg-uranus-orange origin-right"
              />
            </div>

            {/* Steps */}
            <div className="grid grid-cols-5 gap-4 relative z-10">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2, duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                  className="text-center"
                >
                  {/* Circle */}
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full border-2 border-uranus-orange bg-uranus-dark flex items-center justify-center">
                    <span className="text-3xl font-bold text-uranus-orange">
                      {step.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/70 text-sm leading-relaxed max-w-[200px] mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Timeline - Mobile/Tablet Vertical */}
        <div className="lg:hidden">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute top-0 bottom-0 right-6 w-0.5 bg-uranus-gray/30">
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="h-full bg-uranus-orange origin-top"
              />
            </div>

            {/* Steps */}
            <div className="space-y-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="flex items-start gap-6 relative z-10"
                >
                  {/* Circle */}
                  <div className="w-12 h-12 rounded-full border-2 border-uranus-orange bg-uranus-dark flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-uranus-orange">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="pt-2">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {step.title}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import { packages, type PackageType } from '@/lib/pricing'
import { formatPrice } from '@/lib/utils'

export function Pricing() {
  const [activeTab, setActiveTab] = useState<PackageType>('gold')
  const [selectedDuration, setSelectedDuration] = useState<number>(7)

  const activePackage = packages.find((p) => p.id === activeTab)!

  return (
    <section id="pricing" className="py-16 md:py-24 bg-uranus-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-uranus-dark mb-4">
            باقاتنا
          </h2>
          <p className="text-uranus-gray text-lg max-w-xl mx-auto">
            اختر الباقة المناسبة لنشاطك التجاري
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-10"
        >
          <div className="inline-flex bg-white rounded-sm border border-uranus-gray/20 p-1">
            {packages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => {
                  setActiveTab(pkg.id)
                  setSelectedDuration(pkg.durations[0])
                }}
                className={`px-6 py-3 rounded-sm text-sm font-bold transition-all duration-300 relative ${
                  activeTab === pkg.id
                    ? 'text-white'
                    : 'text-uranus-gray hover:text-uranus-dark'
                }`}
                style={
                  activeTab === pkg.id
                    ? { backgroundColor: pkg.color }
                    : undefined
                }
              >
                {pkg.name}
                {pkg.popular && activeTab !== pkg.id && (
                  <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-uranus-orange text-white text-[9px] px-1.5 py-0.5 rounded-full whitespace-nowrap">
                    الأكثر شيوعًا
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Duration Selection */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {activePackage.durations.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDuration(d)}
              className={`px-4 py-2 rounded-sm text-sm font-medium transition-all duration-200 ${
                selectedDuration === d
                  ? 'bg-uranus-orange text-white shadow-orange-glow'
                  : 'bg-white text-uranus-gray border border-uranus-gray/20 hover:border-uranus-orange/50'
              }`}
            >
              {d} {d === 1 || d === 2 ? 'يوم' : 'أيام'}
            </button>
          ))}
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          key={`${activeTab}-${selectedDuration}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-lg mx-auto"
        >
          <div
            className="rounded-sm p-8 border-2 bg-white"
            style={{ borderColor: activePackage.color }}
          >
            {/* Package Name */}
            <div className="text-center mb-6">
              <h3
                className="text-2xl font-bold mb-1"
                style={{ color: activePackage.color }}
              >
                {activePackage.name}
              </h3>
              {activePackage.popular && (
                <span className="inline-flex items-center gap-1 bg-uranus-orange text-white text-xs px-3 py-1 rounded-full">
                  <Star className="w-3 h-3 fill-white" />
                  الأكثر شيوعًا
                </span>
              )}
            </div>

            {/* Price */}
            <div className="text-center mb-8 py-6 border-y border-uranus-gray/10">
              <span className="text-5xl md:text-6xl font-bold text-uranus-dark">
                {formatPrice(activePackage.prices[selectedDuration] || 0)}
              </span>
              <p className="text-uranus-text-secondary text-sm mt-2">
                لمدة {selectedDuration} {selectedDuration === 1 || selectedDuration === 2 ? 'يوم' : 'أيام'}
              </p>
            </div>

            {/* Features */}
            <ul className="space-y-3 mb-8">
              {activePackage.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <Check
                    className="w-5 h-5 flex-shrink-0"
                    style={{ color: activePackage.color }}
                  />
                  <span className="text-uranus-dark text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href="#campaign-request"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector('#campaign-request')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="block w-full text-center text-white py-4 rounded-sm font-bold text-lg transition-all duration-300 hover:shadow-lg hover:scale-[1.01]"
              style={{ backgroundColor: activePackage.color }}
            >
              اطلب هذه الباقة
            </a>
          </div>
        </motion.div>

        {/* Payment Methods Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mt-12 p-6 bg-white rounded-sm border border-uranus-gray/20"
        >
          <h4 className="text-lg font-bold text-uranus-dark mb-4 text-center">
            طرق الدفع
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-uranus-orange/10 flex items-center justify-center flex-shrink-0">
                <span className="text-uranus-orange font-bold text-sm">نقداً</span>
              </div>
              <div>
                <p className="font-medium text-uranus-dark text-sm">الدفع نقداً</p>
                <p className="text-uranus-text-secondary text-xs">في المكتب أو عبر مندوب</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-uranus-orange/10 flex items-center justify-center flex-shrink-0">
                <span className="text-uranus-orange font-bold text-xs">تحويل</span>
              </div>
              <div>
                <p className="font-medium text-uranus-dark text-sm">التحويل المالي</p>
                <p className="text-uranus-text-secondary text-xs">
                  متاح مع إضافة 10% على قيمة الخدمة
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

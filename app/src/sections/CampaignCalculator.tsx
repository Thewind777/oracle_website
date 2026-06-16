import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calculator } from 'lucide-react'
import { packages, goalLabels } from '@/lib/pricing'
import { formatPrice } from '@/lib/utils'
import { useCountUp } from '@/hooks/useCountUp'

type GoalType = 'messages' | 'followers' | 'sales' | 'engagement'
type PackageType = 'bronze' | 'gold' | 'diamond'

export function CampaignCalculator() {
  const [goal, setGoal] = useState<GoalType>('messages')
  const [duration, setDuration] = useState<number>(7)
  const [pkg, setPkg] = useState<PackageType>('gold')
  const [showResult, setShowResult] = useState(false)

  const price = useMemo(() => {
    const selectedPackage = packages.find((p) => p.id === pkg)
    if (!selectedPackage) return null
    return selectedPackage.prices[duration] ?? null
  }, [pkg, duration])

  const animatedPrice = useCountUp(price || 0, 800)

  const availableDurations = useMemo(() => {
    const selectedPackage = packages.find((p) => p.id === pkg)
    return selectedPackage?.durations || []
  }, [pkg])

  const handleCalculate = () => {
    setShowResult(true)
  }

  const handlePackageChange = (newPkg: PackageType) => {
    setPkg(newPkg)
    const selectedPackage = packages.find((p) => p.id === newPkg)
    if (selectedPackage && !selectedPackage.durations.includes(duration)) {
      setDuration(selectedPackage.durations[0])
    }
    setShowResult(false)
  }

  return (
    <section className="py-16 md:py-24 bg-uranus-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-uranus-orange/10 flex items-center justify-center">
            <Calculator className="w-8 h-8 text-uranus-orange" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-uranus-dark mb-3">
            حاسبة تكلفة الحملة
          </h2>
          <p className="text-uranus-gray text-lg">
            احسب تكلفة حملتك الإعلانية في ثوانٍ
          </p>
        </motion.div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-uranus-gray/30 rounded-sm p-6 md:p-8 bg-white"
        >
          <div className="space-y-6">
            {/* Goal Selection */}
            <div>
              <label className="block text-sm font-medium text-uranus-dark mb-2">
                الهدف من الحملة
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {(Object.entries(goalLabels) as [GoalType, string][]).map(
                  ([key, label]) => (
                    <button
                      key={key}
                      onClick={() => {
                        setGoal(key)
                        setShowResult(false)
                      }}
                      className={`px-3 py-2.5 rounded-sm text-sm font-medium transition-all duration-200 ${
                        goal === key
                          ? 'bg-uranus-orange text-white shadow-orange-glow'
                          : 'bg-uranus-light text-uranus-gray hover:bg-uranus-orange/10'
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Package Selection */}
            <div>
              <label className="block text-sm font-medium text-uranus-dark mb-2">
                الباقة
              </label>
              <div className="grid grid-cols-3 gap-2">
                {packages.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => handlePackageChange(p.id)}
                    className={`px-3 py-2.5 rounded-sm text-sm font-medium transition-all duration-200 relative ${
                      pkg === p.id
                        ? 'text-white shadow-orange-glow'
                        : 'bg-uranus-light text-uranus-gray hover:bg-uranus-orange/10'
                    }`}
                    style={
                      pkg === p.id
                        ? { backgroundColor: p.color }
                        : undefined
                    }
                  >
                    {p.name}
                    {p.popular && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-uranus-orange text-white text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap">
                        الأكثر شيوعًا
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selection */}
            <div>
              <label className="block text-sm font-medium text-uranus-dark mb-2">
                المدة
              </label>
              <select
                value={duration}
                onChange={(e) => {
                  setDuration(Number(e.target.value))
                  setShowResult(false)
                }}
                className="w-full px-4 py-3 border-2 border-uranus-gray/30 rounded-sm bg-transparent text-uranus-dark focus:border-uranus-orange focus:outline-none transition-colors"
              >
                {availableDurations.map((d) => (
                  <option key={d} value={d}>
                    {d} {d === 1 || d === 2 ? 'يوم' : 'أيام'}
                  </option>
                ))}
              </select>
            </div>

            {/* Calculate Button */}
            <button
              onClick={handleCalculate}
              className="w-full bg-uranus-orange text-white py-3 rounded-sm font-bold text-lg hover:shadow-orange-glow-lg transition-all duration-300 hover:scale-[1.01]"
            >
              احسب التكلفة
            </button>

            {/* Result */}
            <AnimatePresence>
              {showResult && price !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 20, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: 20, height: 0 }}
                  className="bg-uranus-dark rounded-sm p-6 text-center"
                >
                  <p className="text-white/70 text-sm mb-2">
                    التكلفة المقدرة لحملة{' '}
                    <span className="text-uranus-orange font-bold">
                      {goalLabels[goal]}
                    </span>{' '}
                    لمدة {duration} {duration === 1 || duration === 2 ? 'يوم' : 'أيام'}:
                  </p>
                  <p className="text-4xl md:text-5xl font-bold text-uranus-orange">
                    {formatPrice(animatedPrice)}
                  </p>
                  <p className="text-white/50 text-xs mt-2">
                    السعر يشمل رسوم الإعلان + إدارة الحملة
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react'

const stories = [
  {
    id: '1',
    name: 'مطعم الشام',
    type: 'مطعم',
    result: 'زيادة 300% في الطلبات خلال شهر واحد',
    image: '/assets/success-1.jpg',
  },
  {
    id: '2',
    name: 'صالون لمسة جمال',
    type: 'صالون تجميل',
    result: 'ضعف عدد الحجوزات في أسبوعين',
    image: '/assets/success-2.jpg',
  },
  {
    id: '3',
    name: 'متجر الأناقة',
    type: 'متجر ملابس',
    result: 'زيادة المبيعات بنسبة 250%',
    image: '/assets/success-3.jpg',
  },
]

export function Results() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="py-16 md:py-24 bg-uranus-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            قصص نجاح عملائنا
          </h2>
          <p className="text-white/60 text-lg">
            نتائج حقيقية حققناها لعملائنا
          </p>
        </motion.div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full border border-uranus-gray/40 flex items-center justify-center text-white/60 hover:text-uranus-orange hover:border-uranus-orange transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded-full border border-uranus-gray/40 flex items-center justify-center text-white/60 hover:text-uranus-orange hover:border-uranus-orange transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Stories Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory"
          style={{ scrollBehavior: 'smooth' }}
        >
          {stories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="min-w-[300px] md:min-w-[400px] snap-start flex-shrink-0"
            >
              <div className="bg-uranus-dark border border-uranus-gray/30 rounded-sm overflow-hidden group hover:border-uranus-orange/50 transition-colors duration-300">
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-uranus-dark via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 bg-uranus-orange text-white text-xs px-3 py-1 rounded-full">
                    {story.type}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-5 h-5 text-uranus-orange" />
                    <h3 className="text-xl font-bold text-white">
                      {story.name}
                    </h3>
                  </div>
                  <p className="text-white/70 italic leading-relaxed">
                    &ldquo;{story.result}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'كيف أبدأ حملتي الإعلانية الأولى؟',
    answer:
      'ببساطة! يمكنك ملء نموذج الطلب على موقعنا أو التواصل معنا مباشرة عبر واتساب. سنناقش معك أهدافك وجمهورك المستهدف ونقترح عليك أفضل الباقات المناسبة لنشاطك التجاري.',
  },
  {
    question: 'كم تستغرق الحملة لتحقيق نتائج؟',
    answer:
      'عادة ما تبدأ النتائج بالظهور خلال أقل من 24 ساعة من إطلاق الحملة. لكن لتحقيق أفضل النتائج، نوصي بالباقات ذات المدة الأطول (14-30 يوم) لضمان استقرار الأداء وجمع بيانات كافية لتحسين الحملة.',
  },
  {
    question: 'هل يمكنني استهداف مدينة معينة؟',
    answer:
      'نعم! يمكننا استهداف مدن محددة في ليبيا مثل طرابلس، بنغازي، مصراتة، والمزيد. كما يمكننا الاستهداف حسب المناطق داخل المدينة الواحدة للوصول إلى الجمهور الأقرب إلى موقعك.',
  },
  {
    question: 'ما الفرق بين الباقات الثلاث؟',
    answer:
      'الباقة البرونزية مناسبة للبداية وتشمل إعلان واحد. الباقة الذهبية الأكثر شيوعًا تشمل 3 إعلانات مع كتابة محتوى. الباقة الماسية هي الأشمل مع 7 إعلانات وتصوير دعائي وتقارير أسبوعية.',
  },
  {
    question: 'كيف يمكنني متابعة أداء الحملة بنفسي؟',
    answer:
      'يمكنك متابعة أداء الحملة بنفسك من خلال قسم "Meta Business Suite" في صفحة فيسبوك الخاصة بك. هناك ستجد جميع الإحصائيات مثل المشاهدات والتفاعلات والرسائل. يمكنك الاطلاع على الصورة أدناه لمعرفة المكان بالضبط.',
  },
  {
    question: 'هل يمكنني تعديل الحملة بعد إطلاقها؟',
    answer:
      'نعم، يمكننا إجراء تعديلات على الحملة بعد إطلاقها مثل تغيير الجمهور المستهدف، الصور، أو النصوص. نراقب الحملة باستمرار ونقترح التحسينات لتحقيق أفضل النتائج.',
  },
  {
    question: 'كيف أضيف شخصاً جديداً لإدارة الصفحة؟',
    answer:
      'إذا كنت بحاجة إلى إضافة أحد فريق أورانوس لإدارة صفحتك، يمكنك إضافة الحساب التالي:\n\n🆔 معرف الحساب: 61581750503326\n🔗 رابط الحساب: https://www.facebook.com/share/1Byf2UmET9/?mibextid=wwXIfr\n\nاتبع الخطوات الموضحة في الفيديو بالأسفل لإتمام الإضافة بسهولة.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="py-16 md:py-24 bg-uranus-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-uranus-dark mb-4">
            الأسئلة الشائعة
          </h2>
          <p className="text-uranus-gray text-lg">
            إجابات على أكثر الأسئلة التي يطرحها عملاؤنا
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-uranus-gray/20 rounded-sm bg-white px-6 data-[state=open]:border-uranus-orange/30"
              >
                <AccordionTrigger className="text-right font-bold text-uranus-dark hover:text-uranus-orange hover:no-underline py-4 text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-uranus-text-secondary leading-relaxed pb-4 text-sm">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}

import { Phone, MapPin, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react'
import { getWhatsAppLink } from '@/lib/utils'

const PHONE = '0923332345'

const serviceLinks = [
  'الإعلانات الممولة',
  'كتابة المحتوى',
  'التصميم الجرافيكي',
  'التصوير الدعائي',
  'استشارات تسويقية',
]

const companyLinks = [
  { label: 'من نحن', href: '#' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'الأسعار', href: '#pricing' },
  { label: 'الأسئلة الشائعة', href: '#faq' },
]

export function Footer() {
  return (
    <footer className="bg-uranus-dark text-white" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/asset_1.png"
                alt="أورانوس"
                className="w-12 h-12 object-contain"
              />
              <div>
                <h3 className="font-bold text-xl text-uranus-orange">أورانوس</h3>
                <p className="text-white/60 text-xs">Uranus LTD</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              شريكك في النجاح الرقمي. نساعد الشركات والمتاجر الليبية على الوصول إلى المزيد من العملاء من خلال الإعلانات الممولة.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-bold text-uranus-orange mb-4 text-sm uppercase tracking-wider">
              خدماتنا
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <span className="text-white/70 hover:text-white transition-colors text-sm cursor-default">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-bold text-uranus-orange mb-4 text-sm uppercase tracking-wider">
              روابط سريعة
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault()
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-uranus-orange mb-4 text-sm uppercase tracking-wider">
              تواصل معنا
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${PHONE}`}
                  className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-uranus-orange" />
                  {PHONE}
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppLink('2180923332345')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  واتساب
                </a>
              </li>
              <li>
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-uranus-orange" />
                  السراج - مقابل دار الحجاب
                </span>
              </li>
              <li>
                <span className="text-white/70 text-sm flex items-center gap-2">
                  <Mail className="w-4 h-4 text-uranus-orange" />
                  info@uranus-ads.ly
                </span>
              </li>
            </ul>
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="text-white/50 hover:text-uranus-orange transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/50 hover:text-uranus-orange transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            © 2024 أورانوس. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-white/40 text-xs hover:text-white/60 transition-colors cursor-default">
              سياسة الخصوصية
            </span>
            <span className="text-white/40 text-xs hover:text-white/60 transition-colors cursor-default">
              شروط الاستخدام
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

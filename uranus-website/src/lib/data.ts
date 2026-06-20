export const packages = [
    {
        id: 'bronze',
        name: 'الباقة البرونزية',
        nameEn: 'Bronze Package',
        color: 'from-amber-700 to-amber-500',
        badgeColor: 'bg-amber-700',
        icon: '🥉',
        options: [
            { days: 7, impressions: '10,000 - 30,000', price: 85 },
            { days: 10, impressions: '15,000 - 50,000', price: 130 },
            { days: 15, impressions: '25,000 - 90,000', price: 180 },
            { days: 20, impressions: '30,000 - 110,000', price: 255 },
            { days: 30, impressions: '30,000 - 150,000', price: 350 },
        ],
    },
    {
        id: 'gold',
        name: 'الباقة الذهبية',
        nameEn: 'Gold Package',
        color: 'from-yellow-600 to-yellow-400',
        badgeColor: 'bg-yellow-600',
        icon: '🥇',
        options: [
            { days: 3, impressions: '10,000 - 40,000', price: 80 },
            { days: 7, impressions: '20,000 - 55,000', price: 135 },
            { days: 10, impressions: '30,000 - 65,000', price: 250 },
            { days: 15, impressions: '50,000 - 180,000', price: 350 },
            { days: 20, impressions: '60,000 - 250,000', price: 500 },
            { days: 30, impressions: '90,000 - 350,000', price: 650 },
        ],
    },
    {
        id: 'diamond',
        name: 'الباقة الماسية',
        nameEn: 'Diamond Package',
        color: 'from-blue-900 to-blue-600',
        badgeColor: 'bg-blue-900',
        icon: '💎',
        options: [
            { days: 3, impressions: '20,000 - 55,000', price: 135 },
            { days: 7, impressions: '40,000 - 80,000', price: 250 },
            { days: 10, impressions: '60,000 - 250,000', price: 335 },
            { days: 20, impressions: '120,000 - 450,000', price: 850 },
            { days: 30, impressions: '180,000 - 600,000', price: 1200 },
        ],
    },
];

export const businessTypes = [
    { value: 'restaurant', label: 'مطعم' },
    { value: 'clothing', label: 'ملابس' },
    { value: 'electronics', label: 'إلكترونيات' },
    { value: 'pharmacy', label: 'صيدلية' },
    { value: 'realestate', label: 'عقارات' },
    { value: 'cars', label: 'سيارات' },
    { value: 'salon', label: 'صالون تجميل' },
    { value: 'gym', label: 'نادي رياضي' },
    { value: 'services', label: 'خدمات' },
    { value: 'other', label: 'أخرى' },
];

export const campaignGoals = [
    { value: 'messages', label: 'زيادة الرسائل' },
    { value: 'sales', label: 'زيادة المبيعات' },
    { value: 'followers', label: 'زيادة المتابعين' },
    { value: 'reach', label: 'زيادة الوصول' },
    { value: 'engagement', label: 'زيادة التفاعل' },
    { value: 'traffic', label: 'زيادة الزيارات' },
];

export const followerRanges = [
    { value: 'under500', label: 'أقل من 500' },
    { value: '500to2000', label: '500 إلى 2000' },
    { value: '2000to10000', label: '2000 إلى 10000' },
    { value: '10000to50000', label: '10000 إلى 50000' },
    { value: 'over50000', label: 'أكثر من 50000' },
];

export const pageActivityLevels = [
    { value: 'weak', label: 'ضعيفة' },
    { value: 'medium', label: 'متوسطة' },
    { value: 'good', label: 'جيدة' },
    { value: 'excellent', label: 'ممتازة' },
];

export const services = [
    {
        title: 'الإعلانات الممولة',
        description: 'إدارة حملات Facebook Ads للوصول إلى العملاء المناسبين',
        image: '/assets/service-ads.png',
    },
    {
        title: 'كتابة المحتوى',
        description: 'كتابة منشورات وإعلانات احترافية',
        image: '/assets/service-content.png',
    },
    {
        title: 'التصميم الجرافيكي',
        description: 'تصميم محتوى بصري احترافي',
        image: '/assets/service-design.png',
    },
    {
        title: 'التصوير الدعائي',
        description: 'تصوير المنتجات والخدمات بشكل احترافي',
        image: '/assets/service-photo.png',
    },
    {
        title: 'بيع وشراء USDT',
        description: 'خدمات التحويلات الرقمية',
        image: '/assets/service-usdt.png',
    },
];

export const howItWorks = [
    { step: 1, title: 'اختر الباقة المناسبة', description: 'تصفح الباقات المتاحة واختر ما يناسب احتياجاتك وميزانيتك' },
    { step: 2, title: 'أرسل معلومات نشاطك التجاري', description: 'قم بتعبئة النموذج بمعلومات نشاطك التجاري بالكامل' },
    { step: 3, title: 'نساعدك في تجهيز صلاحيات الصفحة', description: 'فريقنا يرشدك خطوة بخطوة لمنح صلاحيات الصفحة' },
    { step: 4, title: 'ننشئ الحملة الإعلانية', description: 'فريقنا المتخصص يقوم بإنشاء وإعداد الحملة الإعلانية المناسبة' },
    { step: 5, title: 'نطلق الحملة ونتابع النتائج', description: 'نقوم بإطلاق الحملة ومتابعة الأداء وتحسينه يومياً' },
    { step: 6, title: 'تبدأ الرسائل والعملاء بالوصول', description: 'استعد لاستقبال المزيد من العملاء والرسائل على صفحتك' },
];

export const whyChooseUs = [
    { title: 'فهم عميق للسوق الليبي', description: 'نعرف السوق المحلي وثقافته جيداً' },
    { title: 'أسعار واضحة', description: 'لا مفاجآت، الأسعار معلنة وشفافة' },
    { title: 'متابعة مستمرة', description: 'فريقنا يتابع حملاتك يومياً' },
    { title: 'استهداف دقيق', description: 'نصل بمنتجك للعميل المناسب' },
    { title: 'دعم سريع', description: 'فريق دعم متاح للإجابة على استفساراتك' },
    { title: 'إجراءات سهلة', description: 'كل شيء مبسط وخطوات واضحة' },
];

export const faqs = [
    { q: 'هل الإعلانات الممولة مضمونة؟', a: 'نضمن وصول إعلانك للفئة المستهدفة التي تختارها، لكن النتائج تعتمد على عدة عوامل منها جودة المنتج أو الخدمة التي تقدمها والصفحة الخاصة بك.' },
    { q: 'كم تستغرق الحملة؟', a: 'تختلف المدة حسب الباقة التي تختارها، تبدأ من 3 أيام إلى 30 يوماً.' },
    { q: 'هل يمكن استهداف مدينة معينة؟', a: 'نعم، يمكننا استهداف أي مدينة أو منطقة في ليبيا حسب رغبتك.' },
    { q: 'هل أحتاج صفحة فيسبوك؟', a: 'نعم، تحتاج إلى صفحة فيسبوك نشطة لإطلاق الحملة الإعلانية. يمكننا مساعدتك في إنشاء وتجهيز الصفحة.' },
    { q: 'كيف يتم الدفع؟', a: 'يمكنك الدفع نقداً في مكتبنا أو عبر مندوبنا، أو عن طريق التحويل المالي.' },
    { q: 'كيف أتابع النتائج؟', a: 'سنوفر لك تقارير دورية عن أداء الحملة، ويمكنك متابعتها بنفسك من خلال منصة فيسبوك.' },
    { q: 'هل يمكنكم مساعدتي في إعداد الصفحة؟', a: 'نعم، نوفر خدمة تجهيز وتطوير الصفحات الإعلانية لدعم نجاح حملاتك.' },
];

export const companyInfo = {
    name: 'أورانوس للخدمات الإلكترونية',
    nameEn: 'Uranus LTD',
    phone: '0923332345',
    email: 'uranosltd@gmail.com',
    facebook: 'https://www.facebook.com/profile.php?id=100092341773480',
    location: 'السراج – طريق المواشي – طرابلس – ليبيا',
    whatsapp: 'https://wa.me/218923332345',
};
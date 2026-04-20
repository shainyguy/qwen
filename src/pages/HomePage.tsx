import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { LiquidCard } from '../components/LiquidCard';
import { RussiaMap } from '../components/RussiaMap';
import { ProfitCalculator } from '../components/ProfitCalculator';
import { company, stats, advantages, reviews } from '../config/content';
import { partners } from '../config/partners';
import { images } from '../config/images';

// Magnetic Button Component
const MagneticButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3;
    const y = (clientY - (top + height / 2)) * 0.3;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Animated Counter Component
const AnimatedCounter: React.FC<{ value: string; label: string }> = ({ value, label }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <motion.p
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', delay: 0.2 }}
        className="text-5xl md:text-6xl font-bold gradient-text mb-2"
      >
        {value}
      </motion.p>
      <p className="text-gray-600">{label}</p>
    </motion.div>
  );
};

// Sticky Parallax Product Section
const StickyParallaxProducts: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const product1Opacity = useTransform(scrollYProgress, [0, 0.3, 0.5], [1, 1, 0]);
  const product2Opacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7, 1], [0, 0, 1, 1]);
  const text1Y = useTransform(scrollYProgress, [0, 0.5], [0, -100]);
  const text2Y = useTransform(scrollYProgress, [0.3, 0.8], [100, 0]);

  return (
    <div ref={containerRef} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background with parallax */}
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '20%']) }}
          className="absolute inset-0 dotted-bg"
        />
        
        {/* Product 1 */}
        <motion.div 
          style={{ opacity: product1Opacity, y: text1Y }}
          className="absolute inset-0 flex items-center"
        >
          <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-4xl md:text-5xl font-bold mb-6">Серия Лилиум</h3>
              <p className="text-xl text-gray-600 mb-8">
                Идеальное сочетание стиля и функциональности. Премиальные материалы, 
                безупречное качество сборки, широкий выбор цветовых решений.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>Ударопрочный пластик</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>Срок службы более 20 лет</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>12 цветовых решений</span>
                </li>
              </ul>
              <Link to="/catalog" className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-red-500/30 transition-all">
                Подробнее в каталоге
              </Link>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <motion.img
                src={images.placeholderSocket}
                alt="Розетка Лилиум"
                initial={{ scale: 0.8, rotate: -10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-md drop-shadow-2xl"
              />
            </div>
          </div>
        </motion.div>

        {/* Product 2 */}
        <motion.div 
          style={{ opacity: product2Opacity, y: text2Y }}
          className="absolute inset-0 flex items-center"
        >
          <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 flex justify-center">
              <motion.img
                src={images.placeholderSwitch}
                alt="Выключатель"
                initial={{ scale: 0.8, rotate: 10 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                className="w-full max-w-md drop-shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h3 className="text-4xl md:text-5xl font-bold mb-6">Выключатели Kare</h3>
              <p className="text-xl text-gray-600 mb-8">
                Квадратная форма для современных интерьеров. Минималистичный дизайн, 
                тактильно приятные материалы, надёжная механика.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>Закалённое стекло</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>LED-подсветка опционально</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-red-600 rounded-full"></span>
                  <span>Гарантия 5 лет</span>
                </li>
              </ul>
              <Link to="/catalog" className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-red-500/30 transition-all">
                Подробнее в каталоге
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const HomePage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
          <img 
            src={images.placeholderFactory} 
            alt="Завод Makel" 
            className="w-full h-full object-cover opacity-50"
          />
        </div>
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60" />
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 glass-effect rounded-full mb-8"
          >
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-white font-medium">{company.badge}</span>
          </motion.div>
          
          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6"
          >
            <span className="block">Makel.</span>
            <span className="gradient-text block mt-2">{company.tagline}</span>
          </motion.h1>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
          >
            {company.description}
          </motion.p>
          
          {/* Magnetic Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <MagneticButton>
              <Link
                to="/contacts"
                className="inline-block px-10 py-5 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-red-500/30 transition-all"
              >
                Стать партнёром
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                to="/catalog"
                className="inline-block px-10 py-5 glass-effect text-white rounded-2xl font-semibold text-lg hover:bg-white/20 transition-all"
              >
                Каталог
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
          >
            <motion.div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Animated Counters */}
      <section className="py-20 dotted-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter value={stats.years} label="Лет опыта" />
            <AnimatedCounter value={stats.area} label="Площадь производства" />
            <AnimatedCounter value={stats.countries} label="Стран экспорта" />
            <AnimatedCounter value={stats.positions} label="Товарных позиций" />
          </div>
        </div>
      </section>

      {/* Sticky Parallax Products */}
      <StickyParallaxProducts />

      {/* Advantages Section */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            title="Конкуренты отдыхают"
            subtitle="Почему 47+ партнёров по всей России выбирают Makel"
            badge="Преимущества"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <LiquidCard className="p-8 h-full">
                  <div className="text-center">
                    <p className="text-6xl font-bold gradient-text mb-4 opacity-30 absolute top-4 right-4">
                      {adv.value}
                    </p>
                    <h3 className="text-2xl font-bold mb-4 relative">{adv.title}</h3>
                    <p className="text-gray-600 relative">{adv.description}</p>
                  </div>
                </LiquidCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Production Section (Dark) */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={images.placeholderFactory} 
            alt="Производство" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Собственное производство
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Современные заводы площадью 45000 м² оснащены передовым оборудованием. 
                Каждый этап производства контролируется согласно международным стандартам качества.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="glass-effect px-6 py-4 rounded-xl">
                  <p className="text-3xl font-bold text-white">{stats.employees}</p>
                  <p className="text-gray-400">сотрудников</p>
                </div>
                <div className="glass-effect px-6 py-4 rounded-xl">
                  <p className="text-3xl font-bold text-white">ISO 9001</p>
                  <p className="text-gray-400">сертификация</p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="relative">
                <img 
                  src={images.placeholderFactory} 
                  alt="Завод" 
                  className="rounded-3xl shadow-2xl"
                />
                <motion.div
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -bottom-6 -left-6 glass-effect px-6 py-4 rounded-2xl"
                >
                  <p className="text-2xl font-bold gradient-text">{stats.employees}</p>
                  <p className="text-sm text-gray-600">квалифицированных сотрудников</p>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Profit Calculator */}
      <section className="py-24 dotted-bg">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle
            title="Посчитайте свою выгоду"
            subtitle="Сравните прибыль от работы с Makel и конкурентами"
            badge="Калькулятор"
          />
          <ProfitCalculator />
        </div>
      </section>

      {/* Interactive Map */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            title="Партнёры по всей России"
            subtitle={`${partners.length} официальных дистрибьюторов в вашем регионе`}
            badge="География"
          />
          <RussiaMap />
        </div>
      </section>

      {/* Marquee Partners */}
      <section className="py-16 overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto px-4 mb-8">
          <p className="text-center text-gray-500">Нам доверяют</p>
        </div>
        <div className="relative">
          <div className="flex animate-marquee whitespace-nowrap">
            {[...partners, ...partners].map((partner, index) => (
              <div key={`${partner.id}-${index}`} className="px-8 text-gray-400 font-semibold text-lg">
                {partner.name}
              </div>
            ))}
          </div>
          <div className="flex animate-marquee-reverse whitespace-nowrap mt-4">
            {[...partners.slice().reverse(), ...partners.slice().reverse()].map((partner, index) => (
              <div key={`rev-${partner.id}-${index}`} className="px-8 text-gray-300 font-semibold text-lg">
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interiors */}
      <section className="py-24 dotted-bg">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            title="В любых интерьерах"
            subtitle="Продукция Makel идеально вписывается в любой дизайн"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Гостиная', img: images.placeholderProduct },
              { name: 'Ванная', img: images.placeholderProduct },
              { name: 'Кухня', img: images.placeholderProduct },
            ].map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative h-80 rounded-3xl overflow-hidden cursor-pointer"
                >
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <p className="absolute bottom-6 left-6 text-white text-2xl font-bold">{item.name}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            title="Отзывы партнёров"
            subtitle="Что говорят о нас официальные дистрибьюторы"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <LiquidCard className="p-8 h-full">
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <p className="text-sm text-gray-500">{review.company}</p>
                  </div>
                </LiquidCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-red-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Станьте частью команды лидеров
            </h2>
            <p className="text-xl text-white/80 mb-12">
              Присоединяйтесь к сети официальных партнёров Makel и получите доступ к эксклюзивным условиям
            </p>
            <Link
              to="/contacts"
              className="inline-block px-12 py-6 bg-white text-red-600 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all"
            >
              Подать заявку
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

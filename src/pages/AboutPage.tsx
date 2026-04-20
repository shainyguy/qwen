import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { ParallaxImage } from '../components/ParallaxImage';
import { ProfitCalculator } from '../components/ProfitCalculator';
import { timeline, certificates, stats } from '../config/content';
import { images } from '../config/images';

export const AboutPage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero with Parallax */}
      <section className="relative h-[60vh] overflow-hidden">
        <ParallaxImage 
          src={images.placeholderFactory} 
          alt="Завод Makel" 
          className="absolute inset-0 w-full h-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="relative z-10 h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-white px-4"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">О компании</h1>
            <p className="text-xl max-w-2xl mx-auto">
              47 лет лидерства на рынке электротехники
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Facts Cards */}
      <section className="py-24 dotted-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { value: stats.area, label: 'Площадь производства' },
              { value: stats.countries, label: 'Стран экспорта' },
              { value: 'Собственная лаборатория', label: 'Контроль качества' },
              { value: stats.positions, label: 'Товарных позиций' },
              { value: stats.employees, label: 'Сотрудников' },
              { value: 'Турецкий капитал', label: 'Надёжность' },
            ].map((fact, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-8 rounded-3xl text-center"
                >
                  <p className="text-4xl font-bold gradient-text mb-2">{fact.value}</p>
                  <p className="text-gray-600">{fact.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Export Section */}
      <section className="py-24 relative overflow-hidden">
        <ParallaxImage 
          src={images.placeholderFactory} 
          alt="Экспорт" 
          className="absolute inset-0 w-full h-full opacity-10"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <SectionTitle
              title={`Экспорт в ${stats.countries} стран`}
              subtitle="Продукция Makel представлена на четырёх континентах"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {['Европа', 'Азия', 'Африка', 'СНГ'].map((region, index) => (
                <motion.div
                  key={region}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-500 to-red-700 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
                    {region[0]}
                  </div>
                  <p className="font-semibold">{region}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle title="История успеха" />
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-red-500 to-red-700" />
            
            {timeline.map((item, index) => (
              <AnimatedSection key={item.year} delay={index * 0.1}>
                <div className="relative pl-20 pb-12 last:pb-0">
                  <div className="absolute left-6 w-5 h-5 bg-red-600 rounded-full border-4 border-white shadow-lg" />
                  <div className="glass-effect p-6 rounded-2xl">
                    <p className="text-3xl font-bold gradient-text mb-2">{item.year}</p>
                    <p className="text-gray-700">{item.event}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-24 dotted-bg">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle
            title="Сертификаты и стандарты"
            subtitle="Вся продукция соответствует международным стандартам качества"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {certificates.map((cert, index) => (
              <AnimatedSection key={cert.name} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect p-6 rounded-2xl text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-2xl font-bold text-gray-700">
                    {cert.name.split(' ')[0]}
                  </div>
                  <p className="font-semibold mb-1">{cert.name}</p>
                  <p className="text-xs text-gray-500">{cert.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <SectionTitle
            title="Посчитайте свою выгоду"
            subtitle="Узнайте, сколько вы можете заработать с Makel"
          />
          <ProfitCalculator />
        </div>
      </section>
    </div>
  );
};

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { faq } from '../config/content';

export const SupportPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="py-20 dotted-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Поддержка</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Документация, инструкции и ответы на частые вопросы
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Documentation Cards */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <SectionTitle title="Документация" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Инструкции по монтажу', icon: '📋' },
              { title: 'Технические характеристики', icon: '⚙️' },
              { title: 'Сертификаты', icon: '📜' },
              { title: 'Гарантийные условия', icon: '🛡️' },
            ].map((doc, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="glass-effect rounded-3xl p-8 text-center cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="text-5xl mb-4">{doc.icon}</div>
                  <h3 className="font-semibold text-lg">{doc.title}</h3>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <SectionTitle
            title="Частые вопросы"
            subtitle="Ответы на популярные вопросы о сотрудничестве"
          />
          <div className="space-y-4">
            {faq.map((item, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  className="glass-effect rounded-2xl overflow-hidden"
                  initial={false}
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/50 transition-colors"
                  >
                    <span className="font-semibold pr-8">{item.question}</span>
                    <motion.svg
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      className="w-6 h-6 text-gray-500 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-600">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

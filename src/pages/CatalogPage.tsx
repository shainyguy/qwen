import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { catalogCategories, colorPalette } from '../config/content';

export const CatalogPage: React.FC = () => {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="py-20 dotted-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Каталог продукции</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Более 1300 позиций электротехники для любых задач
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-6">
            {catalogCategories.map((category, index) => (
              <AnimatedSection key={category.id} delay={index * 0.1}>
                <motion.div
                  className="glass-effect rounded-3xl overflow-hidden"
                  initial={false}
                >
                  <button
                    onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-white/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center text-white font-bold">
                        {category.name[0]}
                      </div>
                      <span className="text-xl font-semibold">{category.name}</span>
                    </div>
                    <motion.svg
                      animate={{ rotate: expandedCategory === category.id ? 180 : 0 }}
                      className="w-6 h-6 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </motion.svg>
                  </button>
                  
                  <AnimatePresence>
                    {expandedCategory === category.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-8 pb-8 pt-4">
                          {category.items.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                              {category.items.map((item, itemIndex) => (
                                <motion.div
                                  key={item}
                                  initial={{ opacity: 0, y: 20 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{ delay: itemIndex * 0.05 }}
                                  whileHover={{ scale: 1.02 }}
                                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                                >
                                  <div className="aspect-square bg-gray-100 rounded-xl mb-4 flex items-center justify-center">
                                    <span className="text-4xl">🔌</span>
                                  </div>
                                  <h4 className="font-semibold text-lg mb-2">{item}</h4>
                                  <div className="flex gap-2 mb-4">
                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Бестселлер</span>
                                  </div>
                                  <p className="text-sm text-gray-500 mb-4">
                                    Серия скрытой установки, ударопрочный пластик
                                  </p>
                                  <div className="flex gap-1 mb-4">
                                    {colorPalette.slice(0, 6).map((color, ci) => (
                                      <div
                                        key={ci}
                                        className="w-4 h-4 rounded-full border border-gray-200"
                                        style={{ backgroundColor: color }}
                                      />
                                    ))}
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-12 text-gray-500">
                              <p>Товары этой категории скоро появятся</p>
                            </div>
                          )}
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

      {/* Color Customization */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <AnimatedSection>
            <SectionTitle
              title="Кастомизация"
              subtitle="12 цветовых решений для любого интерьера"
            />
            <div className="flex flex-wrap justify-center gap-4 mt-12">
              {colorPalette.map((color, index) => (
                <motion.button
                  key={color}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, type: 'spring' }}
                  whileHover={{ scale: 1.2 }}
                  className="w-16 h-16 rounded-2xl shadow-lg border-2 border-white"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <div className="glass-effect rounded-3xl p-12">
              <h2 className="text-3xl font-bold mb-6">Нужен печатный каталог?</h2>
              <p className="text-gray-600 mb-8">
                Закажите бесплатный печатный каталог с полным ассортиментом продукции
              </p>
              <a
                href="/contacts"
                className="inline-block px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-red-500/30 transition-all"
              >
                Заказать каталог
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { RussiaMap } from '../components/RussiaMap';
import { partners } from '../config/partners';

export const DealersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredPartners = partners.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="py-20 dotted-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Партнёры</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {partners.length} официальных дистрибьюторов по всей России
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Map */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <RussiaMap />
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8 items-center justify-between mb-12">
            <h2 className="text-3xl font-bold">Наши партнёры</h2>
            <input
              type="text"
              placeholder="Поиск по названию или городу..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:w-80 px-6 py-4 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPartners.map((partner, index) => (
              <AnimatedSection key={partner.id} delay={index * 0.02}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-effect rounded-2xl p-6"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{partner.name}</h3>
                      <p className="text-gray-500">{partner.city}</p>
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center text-white font-bold">
                      {partner.id}
                    </div>
                  </div>
                  <p className="text-sm text-gray-400">
                    Официальный дистрибьютор Makel
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
          
          {filteredPartners.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Партнёры не найдены
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <AnimatedSection>
            <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-12 text-white">
              <h2 className="text-3xl font-bold mb-6">Хотите стать партнером?</h2>
              <p className="text-white/80 mb-8">
                Присоединяйтесь к сети официальных дистрибьюторов Makel и получите доступ к эксклюзивным условиям сотрудничества
              </p>
              <a
                href="/contacts"
                className="inline-block px-10 py-5 bg-white text-red-600 rounded-xl font-semibold hover:shadow-2xl transition-all"
              >
                Подать заявку
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

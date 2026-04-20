import { motion } from 'framer-motion';
import { AnimatedSection } from '../components/AnimatedSection';
import { SectionTitle } from '../components/SectionTitle';
import { downloads } from '../config/content';

export const DownloadsPage: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="py-20 dotted-bg">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">Каталоги PDF</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Скачайте полную документацию и каталоги продукции Makel
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Downloads List */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4">
          <div className="space-y-4">
            {downloads.map((doc, index) => (
              <AnimatedSection key={index} delay={index * 0.05}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="glass-effect rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-700 rounded-xl flex items-center justify-center text-white">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{doc.name}</h3>
                      <div className="flex gap-4 text-sm text-gray-500 mt-1">
                        <span>{doc.size}</span>
                        <span>{doc.language}</span>
                      </div>
                    </div>
                  </div>
                  <button className="px-6 py-3 bg-gray-100 hover:bg-red-600 hover:text-white rounded-xl font-medium transition-colors flex items-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Скачать
                  </button>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

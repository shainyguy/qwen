import { useState } from 'react';
import { motion } from 'framer-motion';

export const ProfitCalculator: React.FC = () => {
  const [volume, setVolume] = useState(500000);
  const [margin, setMargin] = useState(25);
  
  const competitorMargin = 18;
  const makelMargin = 35;
  
  const monthlyProfit = (volume * margin) / 100;
  const yearlyProfit = monthlyProfit * 12;
  
  const competitorMonthlyProfit = (volume * competitorMargin) / 100;
  const difference = monthlyProfit - competitorMonthlyProfit;

  return (
    <div className="glass-effect rounded-3xl p-8 md:p-12">
      <h3 className="text-2xl font-bold mb-8 text-center">Калькулятор выгоды</h3>
      
      {/* Volume slider */}
      <div className="mb-8">
        <label className="block text-sm font-semibold mb-2">
          Объём закупки в месяц: {volume.toLocaleString('ru-RU')} ₽
        </label>
        <input
          type="range"
          min="100000"
          max="5000000"
          step="50000"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>100 тыс. ₽</span>
          <span>5 млн. ₽</span>
        </div>
      </div>
      
      {/* Margin slider */}
      <div className="mb-8">
        <label className="block text-sm font-semibold mb-2">
          Ваша маржа: {margin}%
        </label>
        <input
          type="range"
          min="10"
          max="50"
          step="1"
          value={margin}
          onChange={(e) => setMargin(Number(e.target.value))}
          className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>10%</span>
          <span>50%</span>
        </div>
      </div>
      
      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 text-center"
        >
          <p className="text-sm text-gray-600 mb-2">Прибыль в месяц</p>
          <p className="text-3xl font-bold gradient-text">
            {monthlyProfit.toLocaleString('ru-RU')} ₽
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 text-center"
        >
          <p className="text-sm text-gray-600 mb-2">Прибыль в год</p>
          <p className="text-3xl font-bold gradient-text">
            {yearlyProfit.toLocaleString('ru-RU')} ₽
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl p-6 text-center text-white"
        >
          <p className="text-sm opacity-80 mb-2">Выгода vs конкуренты</p>
          <p className="text-3xl font-bold">
            +{difference.toLocaleString('ru-RU')} ₽
          </p>
          <p className="text-xs opacity-80 mt-2">в месяц</p>
        </motion.div>
      </div>
      
      {/* Comparison */}
      <div className="bg-gray-50 rounded-2xl p-6">
        <h4 className="font-semibold mb-4">Сравнение с конкурентами</h4>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Конкуренты (средняя маржа {competitorMargin}%)</span>
              <span className="font-semibold">{competitorMonthlyProfit.toLocaleString('ru-RU')} ₽/мес</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(competitorMargin / 50) * 100}%` }}
                className="h-full bg-gray-400"
              />
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Makel (маржа до {makelMargin}%)</span>
              <span className="font-semibold text-red-600">{((volume * makelMargin) / 100).toLocaleString('ru-RU')} ₽/мес</span>
            </div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(makelMargin / 50) * 100}%` }}
                className="h-full bg-gradient-to-r from-red-500 to-red-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

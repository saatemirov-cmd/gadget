import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './catalog.css';

function CatalogExample() {
  const [openCategory, setOpenCategory] = useState(null);

  const categories = {
    Телефоны: ['iPhone 15', 'Samsung S23', 'Xiaomi 13'],
    Ноутбуки: ['MacBook Pro', 'Dell XPS', 'Asus ROG'],
    Наушники: ['AirPods', 'Sony WH-1000XM5', 'Beats Studio'],
    Часы: ['Apple Watch', 'Samsung Galaxy Watch', 'Xiaomi Watch']
  };

  return (
    <div className="catalog-container">
      <h2 className="title">Нажми на категорию 👇</h2>

      <div className="catalog">
        {Object.keys(categories).map((cat) => (
          <div key={cat}>
            <div
              className="item category"
              onClick={() => setOpenCategory(openCategory === cat ? null : cat)}
            >
              {cat}
            </div>

            <AnimatePresence>
              {openCategory === cat && (
                <motion.div
                  className="subcategory"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {categories[cat].map((item) => (
                    <div key={item} className="item">
                      {item}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CatalogExample;
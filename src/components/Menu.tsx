import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Plus, ShoppingBasket } from 'lucide-react';

const menuItems = [
  {
    category: "Artisan Breads",
    items: [
      { id: "bread-1", name: "Rustic Sourdough", price: 8.50, desc: "Long-fermented for deep flavor and a perfect crust.", img: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&q=80&w=400&h=400" },
      { id: "bread-2", name: "French Baguette", price: 4.50, desc: "Traditional crisp crust with a light, airy crumb.", img: "https://images.unsplash.com/photo-1597079910443-60c43fc4f729?auto=format&fit=crop&q=80&w=400&h=400" },
    ]
  },
  {
    category: "Sweet Treats",
    items: [
      { id: "sweet-1", name: "Colorful Macarons", price: 12.00, desc: "Assorted box of our signature handmade French macarons.", img: "https://images.unsplash.com/photo-1569864358642-9d16197022c9?auto=format&fit=crop&q=80&w=400&h=400" },
      { id: "sweet-2", name: "Honey Glazed Donuts", price: 3.50, desc: "Fluffy donuts dipped in our secret honey glaze.", img: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=400&h=400" },
    ]
  },
  {
    category: "Signature Cakes",
    items: [
      { id: "cake-1", name: "Chocolate Ganache", price: 45.00, desc: "Rich dark chocolate cake with silky ganache layers.", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400&h=400" },
      { id: "cake-2", name: "Berry Chantilly", price: 38.00, desc: "Vanilla cake with fresh mixed berries and whipped cream.", img: "https://images.unsplash.com/photo-1535141192574-5d4897c826a0?auto=format&fit=crop&q=80&w=400&h=400" },
    ]
  }
];

export default function Menu() {
  const { addToCart } = useCart();
  return (
    <section id="menu" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Fresh From the <span className="italic">Oven</span>
          </motion.h2>
          <div className="w-24 h-1 bg-bakery-primary mx-auto mb-6"></div>
          <p className="text-gray-600 max-w-xl mx-auto">
            Discover our wide range of freshly baked goods, made every morning with organic ingredients and traditional techniques.
          </p>
        </div>

        <div className="space-y-20">
          {menuItems.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-display font-bold text-bakery-secondary mb-8 border-b border-bakery-accent pb-2 inline-block">
                {section.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {section.items.map((item, itemIdx) => (
                  <motion.div 
                    key={itemIdx}
                    initial={{ opacity: 0, x: itemIdx % 2 === 0 ? -20 : 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-bakery-soft/30 p-4 rounded-2xl hover:shadow-lg transition-shadow"
                  >
                    <div className="w-32 h-32 flex-shrink-0">
                      <img 
                        src={item.img} 
                        alt={item.name} 
                        className="w-full h-full object-cover rounded-xl"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-grow text-center sm:text-left">
                      <div className="flex justify-between items-center mb-1">
                        <h4 className="text-xl font-bold text-bakery-primary">{item.name}</h4>
                        <span className="text-bakery-secondary font-bold">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.desc}</p>
                      <button 
                        onClick={() => addToCart({ id: item.id, name: item.name, price: item.price, img: item.img })}
                        className="flex items-center justify-center space-x-2 w-full sm:w-auto bg-bakery-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-bakery-secondary transition-colors"
                      >
                        <ShoppingBasket className="h-4 w-4" />
                        <span>Add to Order</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

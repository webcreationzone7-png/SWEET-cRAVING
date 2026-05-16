import { motion } from 'motion/react';
import { ChefHat, ShoppingCart, Menu as MenuIcon } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';
import Checkout from './Checkout';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <>
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2"
            >
              <ChefHat className="h-8 w-8 text-bakery-primary" />
              <span className="text-2xl font-display font-bold text-bakery-primary">Sweet Cravings</span>
            </motion.div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-bakery-primary font-medium transition-colors">Home</a>
              <a href="#menu" className="text-gray-700 hover:text-bakery-primary font-medium transition-colors">Menu</a>
              <a href="#about" className="text-gray-700 hover:text-bakery-primary font-medium transition-colors">Our Story</a>
              <a href="#contact" className="text-gray-700 hover:text-bakery-primary font-medium transition-colors">Contact</a>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-bakery-primary hover:bg-bakery-soft rounded-full transition-colors"
              >
                <ShoppingCart className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow-sm">
                    {itemCount}
                  </span>
                )}
              </motion.button>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsCartOpen(true)}
                className="bg-bakery-primary text-white px-6 py-2 rounded-full font-medium shadow-md hover:bg-bakery-secondary transition-colors"
              >
                Order Now
              </motion.button>
            </div>

            {/* Mobile Actions */}
            <div className="md:hidden flex items-center space-x-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-bakery-primary"
              >
                <ShoppingCart className="h-6 w-6" />
                {itemCount > 0 && (
                  <span className="absolute 0 right-0 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                    {itemCount}
                  </span>
                )}
              </button>
              <button onClick={() => setIsOpen(!isOpen)} className="text-bakery-primary focus:outline-none">
                <MenuIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Links */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <a href="#home" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Home</a>
              <a href="#menu" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Menu</a>
              <a href="#about" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Our Story</a>
              <a href="#contact" className="block text-gray-700 font-medium" onClick={() => setIsOpen(false)}>Contact</a>
              <button 
                onClick={() => { setIsOpen(false); setIsCartOpen(true); }}
                className="w-full bg-bakery-primary text-white px-6 py-2 rounded-full font-medium"
              >
                View Order ({itemCount} items)
              </button>
            </div>
          </motion.div>
        )}
      </nav>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}
      />
      
      <Checkout 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </>
  );
}

import { motion } from 'motion/react';
import { ChefHat, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-bakery-primary text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <ChefHat className="h-8 w-8 text-bakery-accent" />
              <span className="text-2xl font-display font-bold">Sweet Cravings</span>
            </div>
            <p className="text-bakery-accent/80 leading-relaxed">
              Bringing the warmth of traditional baking to your home. Every bite is a journey through flavor and heritage.
            </p>
            <div className="flex space-x-4">
              <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram className="h-5 w-5" />
              </motion.a>
              <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook className="h-5 w-5" />
              </motion.a>
              <motion.a whileHover={{ y: -3 }} href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter className="h-5 w-5" />
              </motion.a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">Quick Links</h4>
            <ul className="space-y-4 text-bakery-accent/80">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#special" className="hover:text-white transition-colors">Special Orders</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">Visit Us</h4>
            <ul className="space-y-4 text-bakery-accent/80">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 flex-shrink-0" />
                <span>123 Baker Street, Heart City, HC 45678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>hello@sweetcravings.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">Newsletter</h4>
            <p className="text-bakery-accent/80 mb-4 text-sm">Join our sweet list for fresh updates and exclusive offers!</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:border-bakery-accent transition-colors"
              />
              <button className="w-full bg-bakery-accent text-bakery-primary font-bold py-3 rounded-xl hover:bg-white transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center text-bakery-accent/60 text-sm">
          <p>© {new Date().getFullYear()} Sweet Cravings Bakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

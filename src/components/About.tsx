import { motion } from 'motion/react';
import { Heart, Star, Award } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-bakery-soft relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-bakery-accent/30 rounded-full blur-3xl -mr-32 -mt-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Baker working" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Experience Tag */}
            <div className="absolute -bottom-6 -right-6 bg-bakery-primary text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-bold font-display">15+</p>
              <p className="text-sm uppercase tracking-wider">Years of Passion</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story of <br/><span className="text-bakery-secondary italic">Golden Crusts</span></h2>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              Started as a small family kitchen in 2009, Sweet Cravings has grown into a beloved community corner. Our secret? We never compromise on time. From our 48-hour sourdough fermentation to our hand-tempered chocolate, every step is a labor of love.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-bakery-secondary">
                  <Heart className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Handmade with Heart</h4>
                  <p className="text-gray-600">No industrial mixers here. Every loaf is shaped by hand using heirloom methods.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-bakery-secondary">
                  <Star className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Organic Ingredients</h4>
                  <p className="text-gray-600">We source only non-GMO grains and farm-fresh dairy from local producers.</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-bakery-secondary">
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Award Winning Quality</h4>
                  <p className="text-gray-600">Voted "Best Local Bakery" for 5 consecutive years by The Daily Foodie.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

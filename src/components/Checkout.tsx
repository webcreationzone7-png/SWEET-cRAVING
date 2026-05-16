import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, QrCode, CreditCard, Banknote } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Checkout({ isOpen, onClose }: CheckoutProps) {
  const { cart, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setStep('success');
      clearCart();
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full z-10"
        >
          <X className="h-6 w-6 text-gray-500" />
        </button>

        <AnimatePresence mode="wait">
          {step === 'form' ? (
            <motion.div 
              key="form"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="flex flex-col md:flex-row w-full"
            >
              {/* Order Summary Sidebar */}
              <div className="w-full md:w-80 bg-bakery-soft/50 p-8 overflow-y-auto">
                <h3 className="text-xl font-display font-bold text-bakery-primary mb-6">Order Summary</h3>
                <div className="space-y-4 mb-8">
                  {cart.map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600">{item.quantity}x {item.name}</span>
                      <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-bakery-accent pt-4 space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Delivery</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between text-xl font-bold text-bakery-primary pt-2">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Form */}
              <div className="flex-grow p-8 overflow-y-auto">
                <h2 className="text-3xl font-display font-bold text-bakery-primary mb-2">Checkout</h2>
                <p className="text-gray-500 mb-8">Please provide your details to complete the order.</p>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Full Name</label>
                    <input 
                      required
                      type="text" 
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-bakery-primary"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Email Address</label>
                    <input 
                      required
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-bakery-primary"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">Phone Number</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="+1 (234) 567-890"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-bakery-primary"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-bold text-gray-700">Delivery Address</label>
                    <textarea 
                      required
                      rows={2}
                      placeholder="Enter your full street address"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-bakery-primary"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <label className="text-sm font-bold text-gray-700 mb-4 block">Payment Method</label>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="border-2 border-bakery-primary bg-bakery-soft/30 p-4 rounded-xl flex flex-col items-center gap-2 cursor-pointer transition-all">
                        <Banknote className="h-6 w-6 text-bakery-primary" />
                        <span className="text-xs font-bold text-bakery-primary">Cash on Delivery</span>
                      </div>
                      <div className="border border-gray-200 p-4 rounded-xl flex flex-col items-center gap-2 cursor-not-allowed opacity-50">
                        <CreditCard className="h-6 w-6 text-gray-400" />
                        <span className="text-xs font-bold text-gray-400">Card (Coming Soon)</span>
                      </div>
                      <div className="border border-gray-200 p-4 rounded-xl flex flex-col items-center gap-2 cursor-not-allowed opacity-50">
                        <QrCode className="h-6 w-6 text-gray-400" />
                        <span className="text-xs font-bold text-gray-400">UPI (Coming Soon)</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="md:col-span-2 bg-bakery-primary text-white py-4 rounded-xl font-bold text-xl shadow-lg hover:bg-bakery-secondary transition-colors mt-4"
                  >
                    Confirm Order
                  </button>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full py-16 px-8 text-center space-y-6"
            >
              <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 className="h-12 w-12" />
              </div>
              <h2 className="text-4xl font-display font-bold text-bakery-primary">Order Received!</h2>
              <p className="text-gray-600 max-w-md mx-auto text-lg">
                Thank you, <span className="font-bold text-bakery-primary">{formData.name}</span>! Your order is being prepared and will be delivered shortly.
              </p>
              <div className="bg-bakery-soft/50 p-6 rounded-2xl max-w-sm mx-auto">
                <p className="text-sm text-gray-500 uppercase tracking-widest mb-2 font-bold">Estimated Delivery</p>
                <p className="text-2xl font-bold text-bakery-secondary underline decoration-bakery-accent decoration-4 underline-offset-4">30 - 45 Minutes</p>
              </div>
              <button 
                onClick={onClose}
                className="bg-bakery-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-bakery-secondary transition-colors mt-8"
              >
                Back to Website
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

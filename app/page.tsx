'use client';

import React from 'react';
import Link from 'next/link';
import { Smartphone, ClipboardList, Sparkles, MapPin, ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  const [mounted, setMounted] = React.useState(false);
  
  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <main 
        className="flex min-h-screen flex-col items-center justify-center bg-apple-gray p-6 selection:bg-neutral-200"
        id="main-container"
      >
        <div className="max-w-3xl w-full text-center space-y-12 relative z-10" id="portal-wrapper">
          <div className="space-y-4">
            <div className="inline-flex w-16 h-16 bg-black rounded-2xl items-center justify-center text-white font-heading font-extrabold text-3xl shadow-xl border border-white/10 mx-auto">
              B
            </div>
            <div className="space-y-2">
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-apple-dark tracking-tight leading-none">
                Bite Bistro
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 font-poppins flex items-center justify-center">
                <MapPin className="w-3.5 h-3.5 text-apple-blue mr-1.5" /> 100 Feet Road, Indiranagar, Bengaluru
              </p>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main 
      className="flex min-h-screen flex-col items-center justify-center bg-apple-gray p-6 selection:bg-neutral-200"
      id="main-container"
    >
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-radial-gradient from-zinc-200/50 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-3xl w-full text-center space-y-12 relative z-10" id="portal-wrapper">
        
        {/* App Logo & Title */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <div className="inline-flex w-16 h-16 bg-black rounded-2xl items-center justify-center text-white font-heading font-extrabold text-3xl shadow-xl border border-white/10 mx-auto">
            B
          </div>
          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl text-apple-dark tracking-tight leading-none">
              Bite Bistro
            </h1>
            <p className="text-xs sm:text-sm text-gray-500 font-poppins flex items-center justify-center">
              <MapPin className="w-3.5 h-3.5 text-apple-blue mr-1.5" /> 100 Feet Road, Indiranagar, Bengaluru
            </p>
          </div>
        </motion.div>

        {/* Portal Options Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          
          {/* OPTION 1: CUSTOMER APP */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/user" className="group block text-left bg-white border border-gray-100 rounded-[32px] p-8 apple-shadow hover:apple-shadow-lg transition-all hover:-translate-y-1 duration-300 relative overflow-hidden h-full">
              {/* Subtle top decoration */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-400 to-apple-blue" />
              
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-blue-50 text-apple-blue rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-apple-blue group-hover:text-white transition-all duration-300">
                    <Smartphone className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-heading font-bold text-xl text-apple-dark flex items-center">
                      Customer App
                      <Sparkles className="w-4 h-4 ml-1.5 text-amber-400 fill-amber-400" />
                    </h2>
                    <p className="font-roboto text-xs text-gray-400 leading-relaxed">
                      Handcrafted Tandoori Paneer pizzas, Gourmet Butter Chicken burgers, and Cardamom Masala Chai with fully interactive Razorpay UPI.
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center text-xs font-poppins font-bold text-apple-blue group-hover:translate-x-1 transition-transform">
                  <span>Enter Menu</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 stroke-[2.5]" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* OPTION 2: BISTRO DASHBOARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link href="/admin" className="group block text-left bg-white border border-gray-100 rounded-[32px] p-8 apple-shadow hover:apple-shadow-lg transition-all hover:-translate-y-1 duration-300 relative overflow-hidden h-full">
              {/* Subtle top decoration */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-zinc-700 to-apple-dark" />
              
              <div className="space-y-6 flex flex-col justify-between h-full">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-zinc-50 text-apple-dark rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-apple-dark group-hover:text-white transition-all duration-300">
                    <ClipboardList className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1.5">
                    <h2 className="font-heading font-bold text-xl text-apple-dark">
                      Bistro Dashboard
                    </h2>
                    <p className="font-roboto text-xs text-gray-400 leading-relaxed">
                      Real-time cooking ticket queues, menu inventory database editor, promotion campaign creations, CRM registry, and daily sales metrics.
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center text-xs font-poppins font-bold text-apple-dark group-hover:translate-x-1 transition-transform">
                  <span>Manage Kitchen</span>
                  <ArrowRight className="w-4 h-4 ml-1.5 stroke-[2.5]" />
                </div>
              </div>
            </Link>
          </motion.div>

        </div>

        {/* Subtle Footer credit */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-[10px] text-gray-500 font-mono"
        >
          GOLD RATING • 4.9 STARS (142 CUSTOMER REVIEWS)
        </motion.p>

      </div>
    </main>
  );
}

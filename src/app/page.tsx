"use client";

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

// Replace with your actual Cloudinary base URL
const CLOUDINARY_BASE = "https://res.cloudinary.com/daxjf0uyj/image/upload/v1787000610/";

export default function Home() {
  const features = [
    {
      id: 1,
      image: `${CLOUDINARY_BASE}/features_01_rx7bi8.png`,
      title: "TOP 1 TIKTOK SHOP",
      desc: "Bromen secara konsisten menduduki peringkat #1 dalam kategori Men's Grooming di TikTok Shop. Brand awareness yang sudah matang memudahkan Anda melakukan closing."
    },
    {
      id: 2,
      image: `${CLOUDINARY_BASE}/features_03_cfcrse.png`,
      title: "SHOPEE SUPER BRAND",
      desc: "Mencatatkan volume penjualan fantastis di Shopee setiap bulannya. Menjadi mitra Bromen berarti Anda menjual produk yang sudah dicari oleh jutaan pria."
    },
    {
      id: 3,
      image: `${CLOUDINARY_BASE}/features_02_takepm.png`,
      title: "LAZADA BEST SELLER",
      desc: "Terbukti sebagai produk pilihan utama di Lazada dengan rating 4.9/5. Kepercayaan konsumen yang tinggi meminimalisir hambatan saat Anda menawarkan produk."
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [partners, setPartners] = useState(0);
  const [products, setProducts] = useState(0);

  useEffect(() => {
    if (isInView) {
      animate(0, 15, {
        duration: 2,
        onUpdate: (v) => setPartners(Math.floor(v)),
      });
      animate(0, 1000000, {
        duration: 2,
        onUpdate: (v) => setProducts(Math.floor(v)),
      });
    }
  }, [isInView]);

  return (
    <main className="bg-black min-h-screen w-full selection:bg-blue-500 selection:text-white">
      <div className="w-full bg-black">
        
        {/* SECTION 1: HERO */}
        <section className="relative w-full min-h-screen bg-gradient-to-b from-[#001D4A] to-[#000000] flex items-center justify-center overflow-hidden px-6 lg:px-24 py-20 md:py-0">
          <div className="max-w-[1300px] w-full flex flex-col md:flex-row items-center justify-center gap-10 md:gap-12 lg:gap-24 mx-auto">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-[40%] flex justify-center"
            >
              <div className="relative aspect-square w-full max-w-[280px] sm:max-w-[320px] md:max-w-[420px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src={`${CLOUDINARY_BASE}/Hero_01_kpdqqn.jpg`} 
                  alt="Bromen Achievement"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full md:w-[55%] flex flex-col space-y-5 md:space-y-6 text-center md:text-left"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black text-white leading-[1.1] md:leading-[1] uppercase tracking-tighter">
                Dicari <span className="text-blue-400">affiliates</span>
                <br className="hidden md:block" /> seluruh indonesia
              </h1>

              <p className="text-gray-400 text-sm md:text-base lg:text-lg leading-relaxed font-light max-w-[320px] sm:max-w-md mx-auto md:mx-0">
                Bergabunglah menjadi affiliates bromen, solusi skincare cowok yang dirancang khusus untuk performa maksimal.
                Dapatkan banyak hadiah dan kesempatan menarik
              </p>

              <div className="flex flex-col items-center md:items-start gap-4 mb-2">
                <div className="flex flex-col gap-1 text-center md:text-left">
                  <span className="text-orange-500 font-black tracking-[0.3em] uppercase text-[9px] md:text-[11px] leading-tight">
                    Hanya 200 Affiliate Per Kota
                  </span>
                  <span className="text-gray-400 font-bold tracking-[0.5em] uppercase text-[8px] md:text-[9px] opacity-80">
                    Kuota Terbatas
                  </span>
                </div>
              </div>

              <div className="pt-4 md:pt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-3 md:gap-4">
                <a href="#join">
                  <button className="bg-blue-600 hover:bg-white hover:text-black text-white font-black px-8 py-4 rounded-full text-[10px] uppercase tracking-widest transition-all shadow-xl active:scale-95 w-full sm:w-auto">
                    Daftar Sekarang
                  </button>
                </a>
              </div>
            </motion.div>

          </div>
        </section>

        {/* SECTION 2: FEATURES */}
        <section className="w-full bg-[#000000] py-32 px-6 lg:px-24 border-t border-white/5">
          <div className="max-w-[1300px] mx-auto">
            
            {/* Section Header */}
            <div className="mb-24 text-center md:text-left">
              <h2 className="text-4xl md:text-5xl font-black text-white">
                DOMINASI PASAR
                <br />
                <span className="text-xl font-light text-gray-500">Bromen sudah terbukti di berbagai marketplace</span>
              </h2>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="flex flex-col group"
                >
                  {/* Card Image Container: Full width with 16:10 aspect ratio */}
                  <div className="relative w-full aspect-[16/10] mb-8 overflow-hidden rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-orange-500/50 transition-colors">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Text Content */}
                  <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed font-light text-base lg:text-lg">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 3: LAST WINNER */}
        <section className="w-full bg-gradient-to-b from-black to-[#001D4A] text-white overflow-hidden">
          <div className="max-w-[1400px] mx-auto min-h-screen md:h-[720px] px-6 lg:px-20 flex flex-col md:flex-row items-center gap-10 py-16 md:py-0">
            
            <div className="w-full md:w-[40%] flex flex-col justify-center text-left">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="mb-6"
              >
                <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.95]">
                  Daftar sekarang
                </h2>
                <p className="text-lg md:text-xl text-gray-500 font-bold uppercase tracking-tight mt-4">
                  Dan dapatkan komisi dari 10 % hingga 15%
                </p>
              </motion.div>
              
              <div className="flex gap-8 mt-4 border-t border-white/10 pt-6">
                <div className="flex flex-col items-center md:items-start border-l-2 border-orange-600/30 pl-6">
                  <p className="text-gray-400 font-bold uppercase text-[10px] md:text-xs tracking-widest mb-1">Komisi hingga</p>
                  <div className="flex items-baseline gap-1">
                    <h2 className="text-7xl lg:text-8xl font-black tracking-tighter">{partners}</h2>
                    <span className="text-3xl font-black text-orange-600">%</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full md:w-[60%] h-full py-10 md:py-20">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="relative w-full h-[400px] md:h-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl shadow-black/50"
              >
                <img 
                  src={`${CLOUDINARY_BASE}/winner-01_ppnkl4.jpg`} 
                  className="w-full h-full object-cover" 
                  alt="Main Winner" 
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
              </motion.div>
            </div>

          </div>
        </section>

        {/* SECTION 4: STATISTICS */}
        <section 
          ref={ref} 
          className="min-h-screen md:h-screen w-full bg-gradient-to-b from-[#001D4A] to-[#000000] text-white flex items-center justify-center overflow-hidden px-6 lg:px-24 py-20 md:py-0"
        >
          <div className="max-w-[1300px] w-full flex flex-col md:flex-row items-center gap-12 lg:gap-24">
            
            <div className="w-full md:w-1/2 flex flex-col justify-center space-y-8 md:space-y-12">
              <div className="text-center md:text-left">
                <span className="text-orange-500 font-black tracking-[0.4em] uppercase text-[10px] block mb-4">
                  Angka membuktikan
                </span>
                <h3 className="text-3xl lg:text-4xl font-black uppercase tracking-tighter leading-tight">
                  Kualitas dan kepercayaan pelanggan <br /> 
                </h3>
                <span className="text-gray-500 text-sm lg:text-2xl font-light">Menjadikan bromen pilihan utama cowok indonesia</span>
              </div>

              <div className="flex flex-col gap-8">
                <div className="flex flex-col items-center md:items-start border-l-2 border-orange-600/30 pl-6">
                  <div className="flex items-baseline gap-1">
                    <h2 className="text-6xl lg:text-8xl font-black tracking-tighter leading-none">{products}</h2>
                    <span className="text-3xl font-black text-orange-600">++</span>
                  </div>
                  <p className="text-gray-400 font-bold uppercase text-[10px] md:text-xs tracking-widest mt-2">Cowok sudah pakai bromen</p>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 md:gap-4 shrink-0 pb-10 md:pb-0">
              <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img src={`${CLOUDINARY_BASE}/stats_01_z7d3v2.png`} className="w-full h-full object-cover" alt="Stock" />
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10 mt-4 md:mt-8">
                <img src={`${CLOUDINARY_BASE}/stats_02_gyioiv.png`} className="w-full h-full object-cover" alt="Logistics" />
              </motion.div>

              <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10 -mt-4 md:-mt-8">
                <img src={`${CLOUDINARY_BASE}/stats_03_g67hbe.png`} className="w-full h-full object-cover" alt="Warehouse" />
              </motion.div>
              
              <motion.div whileHover={{ y: -10 }} className="aspect-square rounded-2xl overflow-hidden border border-white/10">
                <img src={`${CLOUDINARY_BASE}/stats_04_sgpfkw.png`} className="w-full h-full object-cover" alt="Distribution" />
              </motion.div>

            </div>

          </div>
        </section>

        {/* SECTION 5: FINAL CTA */}
        <section id="join" className="h-screen w-full bg-gradient-to-t from-[#001D4A] to-[#000000] flex items-center justify-center overflow-hidden px-6">
          <div className="max-w-[1000px] w-full text-center relative">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center space-y-8"
            >
              <div className="space-y-4">
                <span className="text-orange-500 font-black tracking-[0.5em] uppercase text-xs">
                  Siap membuktikan keunggulan program kami
                </span>
                <div className="flex flex-col items-center text-center w-full">
                  <h2 className="text-5xl sm:text-7xl lg:text-[100px] font-black text-white uppercase tracking-tighter leading-none">
                    MULAI SUKSESMU <br />
                    <span className="text-gray-400">DENGAN</span>
                  </h2>

                  <div className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[420px] mt-4 flex justify-center items-center mx-auto">
                    <img 
                      src={`${CLOUDINARY_BASE}/LOGO_PUTIH_t6f7d3.png`} 
                      alt="Bromen" 
                      className="w-full h-auto object-contain block" 
                    />
                  </div>
                </div>
              </div>

              <p className="text-gray-400 text-lg md:text-xl font-light max-w-xl mx-auto leading-relaxed">
                Segera kontak tim kami dan daftarkan dirimu melalui jalur pilihan di bawah ini.
              </p>

              <div className="flex flex-col items-center space-y-6 pt-4 w-full">
                <motion.div 
                  whileHover={{ scale: 1.05, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group w-full max-w-sm md:max-w-md"
                >
                  <div className="absolute inset-1 bg-orange-600 rounded-full blur-[20px] opacity-70 group-hover:blur-[30px] group-hover:opacity-90 transition duration-1000"></div>
                  <a 
                    href="https://api.whatsapp.com/message/BK6XRLVIDM2IA1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative bg-orange-600 text-white font-black w-full py-5 rounded-full text-[11px] md:text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all group overflow-hidden"
                  >
                    <span className="relative group-hover:text-black transition-colors duration-300">
                      Gabung Affiliates Sekarang
                    </span>
                    <svg className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full max-w-sm md:max-w-md"
                >
                  <a 
                    href="https://forms.gle/nRkMME68ghRNTJHS8"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full py-5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white font-black text-[11px] md:text-xs uppercase tracking-[0.3em] transition-all hover:bg-white hover:text-black"
                  >
                    Daftar dengan Isi Form Affiliates
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

      </div>

      <footer className="py-10 bg-black border-t border-white/5 text-center">
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.5em]">
          © 2026 Bromen Indonesia
        </p>
      </footer>
    </main>
  );
}
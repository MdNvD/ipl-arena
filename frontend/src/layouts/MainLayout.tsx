import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/components/Navbar/Navbar';
import { MobileBottomDock } from '@/components/Navbar/MobileBottomDock';
import { Footer } from '@/components/Footer/Footer';
import { useLenis } from '@/hooks/useLenis';
import { pageTransition } from '@/animations/motion';

export const MainLayout: React.FC = () => {
  const { pathname } = useLocation();
  useLenis();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#080B14] text-white">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <MobileBottomDock />
    </div>
  );
};

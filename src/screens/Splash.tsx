import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';

export default function Splash() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setTimeout(() => {
      // Fake auth check
      const isLoggedIn = localStorage.getItem('isLoggedIn');
      const hasAppLock = localStorage.getItem('appLockPin');
      
      if (isLoggedIn) {
        if (hasAppLock) {
          navigate('/app-lock', { replace: true });
        } else {
          navigate('/home', { replace: true });
        }
      } else {
        navigate('/login', { replace: true });
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex-1 bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex flex-col items-center justify-center text-white p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute -top-32 -left-32 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -bottom-32 -right-32 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50"
      />

      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center z-10"
      >
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="bg-white/10 backdrop-blur-md p-4 rounded-3xl shadow-2xl mb-6 relative border border-white/20"
        >
          <img src="https://i.ibb.co/rKwQVx0x/1000049684-removebg-preview.png" alt="RozKhata" className="w-32 h-32 object-contain filter drop-shadow-lg" />
        </motion.div>
        
        <h1 className="text-5xl font-extrabold mb-3 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">{t('appName')}</h1>
        <p className="text-blue-100 text-lg font-medium opacity-90 tracking-wide">{t('splashSubtitle1')}</p>
        <p className="text-blue-200 text-sm opacity-80 mt-1">{t('splashSubtitle2')}</p>

        {/* Loader */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
          <span className="text-sm text-blue-100/70 uppercase tracking-widest font-semibold animate-pulse">Loading</span>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8"
      >
        <div className="font-bold text-sm tracking-widest uppercase flex gap-1.5 items-center">
          <span className="text-[#FF9933]">MAKE</span>
          <span className="text-white">IN</span>
          <span className="text-[#138808]">INDIA</span>
        </div>
      </motion.div>
    </div>
  );
}

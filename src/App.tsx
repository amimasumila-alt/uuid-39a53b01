import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { VoidCanvas } from './components/VoidCanvas';
import { AlertTriangle, TrendingUp, Activity, Eye, Zap } from 'lucide-react';

const GlitchText = ({ text }: { text: string }) => (
  <span className="glitch-text" data-text={text}>
    {text}
  </span>
);

const NavItem = ({ label, onClick, active }: { label: string, onClick: () => void, active: boolean }) => (
  <motion.div 
    whileHover={{ scale: 1.1, x: 10 }}
    onClick={onClick}
    className={`anti-nav-item brutalist-border px-4 py-2 mb-4 cursor-none transition-all ${active ? 'bg-[#cfff00] text-[#050505]' : 'bg-transparent text-[#cfff00]'}`}
  >
    <span className="font-bold tracking-tighter text-xl uppercase">{label}</span>
  </motion.div>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('entry');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchMode, setGlitchMode] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleWheel = (e: WheelEvent) => {
      setZoom(prev => Math.max(0.5, Math.min(2, prev + e.deltaY * 0.001)));
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('wheel', handleWheel);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('wheel', handleWheel);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchMode(true);
      setTimeout(() => setGlitchMode(false), 150);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen w-full overflow-hidden selection:bg-[#cfff00] selection:text-[#050505] ${glitchMode ? 'invert' : ''}`}>
      <div className="grain-overlay" />
      
      {/* Custom Cursor */}
      <div 
        className="custom-cursor" 
        style={{ transform: `translate(${mousePos.x - 10}px, ${mousePos.y - 10}px)` }} 
      />
      <div 
        className="custom-cursor-inner" 
        style={{ transform: `translate(${mousePos.x - 2}px, ${mousePos.y - 2}px)` }} 
      />

      <VoidCanvas />

      {/* UI Layer */}
      <div 
        className="relative z-10 flex h-screen transition-transform duration-300 ease-out"
        style={{ transform: `scale(${zoom})` }}
      >
        {/* Left Navigation - Brutalist */}
        <nav className="w-64 p-8 flex flex-col justify-center border-r-4 border-[#cfff00] bg-[#050505]/50 backdrop-blur-md">
          <div className="mb-12">
            <h1 className="text-4xl font-black leading-none tracking-tighter text-[#cfff00]">
              SB<br/>TRADEX
            </h1>
            <p className="text-xs mt-2 opacity-50 uppercase tracking-widest">Void Capital Agency</p>
          </div>
          
          <NavItem label="The Initiation" active={activeSection === 'entry'} onClick={() => setActiveSection('entry')} />
          <NavItem label="Neural Patterns" active={activeSection === 'patterns'} onClick={() => setActiveSection('patterns')} />
          <NavItem label="Market Gore" active={activeSection === 'gore'} onClick={() => setActiveSection('gore')} />
          <NavItem label="Ascension" active={activeSection === 'ascension'} onClick={() => setActiveSection('ascension')} />
        </nav>

        {/* Content Area */}
        <main className="flex-1 relative p-12 overflow-hidden">
          <AnimatePresence mode="wait">
            {activeSection === 'entry' && (
              <motion.div 
                key="entry"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="h-full flex flex-col justify-center"
              >
                <div className="max-w-2xl">
                  <h2 className="text-8xl font-black uppercase italic tracking-tighter leading-none mb-6">
                    <GlitchText text="Stop Guessing." />
                  </h2>
                  <p className="text-2xl font-mono leading-relaxed mb-8 opacity-80">
                    Trading is not a skill. It is a <span className="text-[#4b0082] underline decoration-double">surrender</span> to the chaos of the void. 
                    We don't teach you to read charts. We teach you to hear the scream of the market.
                  </p>
                  <div className="brutalist-border p-6 inline-block bg-[#cfff00] text-[#050505] font-bold text-xl cursor-none hover:bg-white transition-colors"
                       onClick={() => setActiveSection('patterns')}>
                    ENTER THE MAELSTROM
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'patterns' && (
              <motion.div 
                key="patterns"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                className="h-full flex flex-col justify-center"
              >
                <div className="grid grid-cols-2 gap-8">
                  <div className="brutalist-border p-8 bg-[#050505]/80">
                    <Activity className="w-12 h-12 mb-4 text-[#cfff00]" />
                    <h3 className="text-3xl font-black uppercase mb-4">Neural Volume</h3>
                    <p className="font-mono opacity-70">
                      Forget the RSI. Forget the MACD. We analyze the collective fear of 10 million souls trapped in a candlestick pattern.
                    </p>
                  </div>
                  <div className="brutalist-border p-8 bg-[#050505]/80 transform rotate-3">
                    <TrendingUp className="w-12 h-12 mb-4 text-[#cfff00]" />
                    <h3 className="text-3xl font-black uppercase mb-4">Fractal Greed</h3>
                    <p className="font-mono opacity-70">
                      The market is a mirror. If you see a bull, you are the prey. If you see a bear, you are the winter.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'gore' && (
              <motion.div 
                key="gore"
                initial={{ opacity: 0, rotate: -5 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 5 }}
                className="h-full flex flex-col justify-center items-center text-center"
              >
                <div className="relative">
                  <AlertTriangle className="w-32 h-32 mb-6 text-[#880808] animate-pulse" />
                  <h2 className="text-7xl font-black uppercase italic leading-none mb-6">
                    <GlitchText text="Liquidate Everything" />
                  </h2>
                  <p className="max-w-lg text-xl font-mono opacity-70 mb-8">
                    The most valuable lesson is the total loss of self. Only when your account is zero do you finally see the truth.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <div className="brutalist-border px-6 py-2 bg-white text-black font-bold hover:invert transition-all cursor-none">
                      ACCEPT THE VOID
                    </div>
                    <div className="brutalist-border px-6 py-2 bg-transparent text-white font-bold hover:bg-red-900 transition-all cursor-none">
                      RESIST (FAIL)
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeSection === 'ascension' && (
              <motion.div 
                key="ascension"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                className="h-full flex flex-col justify-center items-center"
              >
                <div className="relative group">
                  <Eye className="w-64 h-64 text-[#cfff00] opacity-20 group-hover:opacity-100 transition-opacity duration-1000" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Zap className="w-12 h-12 text-[#cfff00] mx-auto mb-4" />
                      <h2 className="text-4xl font-black uppercase">God Mode</h2>
                      <p className="font-mono text-xs opacity-50 mt-2">You are now the market. The market is you.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-12 text-xs font-mono opacity-30 animate-bounce">
                  SCROLL TO DISSOLVE
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Breaking the Fourth Wall - Right Sidebar */}
        <aside className="w-80 p-8 border-l-4 border-[#cfff00] bg-[#050505]/50 backdrop-blur-md flex flex-col justify-between">
          <div className="space-y-8">
            <div className="p-4 border border-[#cfff00]/30 bg-[#cfff00]/5">
              <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2">System Status</p>
              <p className="font-mono text-sm">
                STATUS: <span className="text-green-500">CRITICAL</span><br/>
                LATENCY: {Math.floor(Math.random() * 1000)}ms<br/>
                EGO: <span className="text-red-500">OVERLOADED</span>
              </p>
            </div>
            
            <div className="p-4 border border-[#cfff00]/30 bg-[#cfff00]/5">
              <p className="text-[10px] uppercase tracking-widest opacity-50 mb-2">Observation</p>
              <p className="font-mono text-sm italic">
                "Your mouse movements suggest a 42% probability of panic selling within the next 3 minutes."
              </p>
            </div>
          </div>

          <div className="text-[10px] font-mono opacity-30 text-right">
            © 2026 SB TRADEX // NULL_VOID_LOGIC
          </div>
        </aside>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { Sparkles, Terminal, ShieldCheck } from 'lucide-react';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Iniciando Steven Xcorp Core...');

  useEffect(() => {
    const messages = [
      'Iniciando Steven Xcorp Core...',
      'Carregando Visual & Red Smoke Canvas...',
      'Otimizando Core Web Vitals...',
      'Conectando Servidores de Alta Performance...',
      'STEVEN XCORP - Prontidão 100%'
    ];

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 3;
      if (currentProgress > 100) {
        currentProgress = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsLoaded(true);
          if (onComplete) onComplete();
        }, 600);
      }
      setProgress(currentProgress);

      if (currentProgress < 25) setStatusMessage(messages[0]);
      else if (currentProgress < 55) setStatusMessage(messages[1]);
      else if (currentProgress < 80) setStatusMessage(messages[2]);
      else if (currentProgress < 95) setStatusMessage(messages[3]);
      else setStatusMessage(messages[4]);
    }, 40);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (isLoaded) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070204] text-white transition-opacity duration-700 ease-out ${
        progress === 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Red Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.15)_0,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b071220_1px,transparent_1px),linear-gradient(to_bottom,#3b071220_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6 text-center space-y-8">
        
        {/* Animated Brand Logo Icon */}
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-red-600 via-rose-600 to-amber-500 p-[1.5px] shadow-2xl shadow-red-900/50 animate-pulse">
            <div className="w-full h-full bg-[#0A0204] rounded-[15px] flex items-center justify-center">
              <span className="font-black text-3xl bg-gradient-to-r from-red-500 via-rose-400 to-amber-300 bg-clip-text text-transparent tracking-tighter">
                X
              </span>
            </div>
          </div>
          <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-rose-400 animate-spin" style={{ animationDuration: '4s' }} />
        </div>

        {/* Brand Name */}
        <div className="space-y-1">
          <h1 className="text-2xl font-extrabold tracking-widest text-white uppercase">
            STEVEN <span className="text-rose-500">XCORP</span>
          </h1>
          <p className="text-xs font-mono tracking-widest text-slate-400 uppercase">
            Creative Digital Studio & Engineering
          </p>
        </div>

        {/* Counter Percentage */}
        <div className="space-y-3 w-full">
          <div className="flex items-center justify-between text-xs font-mono text-rose-300">
            <span className="flex items-center gap-1.5 text-slate-400">
              <Terminal className="w-3.5 h-3.5 text-rose-400" />
              {statusMessage}
            </span>
            <span className="font-extrabold text-sm text-rose-400">{progress}%</span>
          </div>

          {/* Progress Bar Container */}
          <div className="w-full h-1.5 bg-[#120306] border border-red-900/50 rounded-full overflow-hidden p-[1px]">
            <div
              className="h-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 rounded-full transition-all duration-150 shadow-lg shadow-red-900/50"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#120306] border border-red-900/50 text-[11px] font-mono text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
          <span>Qualidade & Performance Garantidas</span>
        </div>

      </div>
    </div>
  );
};


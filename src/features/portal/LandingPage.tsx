import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, Scissors, Music, Disc } from 'lucide-react';
import { useTitle } from '../../hooks/useTitle';
import { useFavicon } from '../../hooks/useFavicon';

export const LandingPage: React.FC = () => {
  useTitle('Its-a-Hit! Portal');
  useFavicon(`${import.meta.env.BASE_URL}vt-48.png`);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between overflow-hidden relative">
      {/* Dynamic Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-rose-900/10 blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-6 py-8 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Music className="text-white w-5 h-5" />
          </div>
          <span className="font-black italic tracking-tighter uppercase text-lg">Its-a-Hit!</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 bg-slate-900/50 border border-white/5 px-3 py-1.5 rounded-full">v1.0.0</span>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 py-12">
        <div className="max-w-3xl space-y-6">
          {/* Logo / Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest animate-in fade-in duration-1000">
            <Disc className="w-3.5 h-3.5 animate-spin-slow" />
            The Ultimate Music Timeline Game
          </div>

          <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter uppercase leading-[0.9] text-white animate-in slide-in-from-bottom-4 duration-1000">
            IT'S-A-HIT!
          </h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs md:text-sm max-w-md mx-auto animate-in fade-in duration-1000 delay-500">
            Test your ear for music. Order records on a vertical timeline and see who can survive the longest.
          </p>

          {/* Dual Portal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12 max-w-2xl mx-auto w-full">
            {/* Play Game Card */}
            <div 
              onClick={() => navigate('/play')}
              className="group cursor-pointer bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 rounded-3xl p-8 backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] hover:bg-slate-900/70 hover:shadow-2xl hover:shadow-indigo-500/5 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl group-hover:bg-indigo-500/10 transition-all" />
              <div className="w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Play className="text-white w-8 h-8 fill-current ml-1" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">Play Game</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-[200px]">
                Jump into the Analog Chronometer timeline challenge.
              </p>
              <div className="mt-6 px-5 py-2 bg-white text-slate-950 rounded-xl font-black uppercase text-[10px] tracking-wider transform group-hover:translate-y-[-2px] transition-all duration-300">
                Start Game
              </div>
            </div>

            {/* Trimmer Editor Card */}
            <div 
              onClick={() => navigate('/trimmer')}
              className="group cursor-pointer bg-slate-900/40 border border-white/5 hover:border-rose-500/30 rounded-3xl p-8 backdrop-blur-xl transition-all duration-300 hover:scale-[1.03] hover:bg-slate-900/70 hover:shadow-2xl hover:shadow-rose-500/5 flex flex-col items-center text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full blur-xl group-hover:bg-rose-500/10 transition-all" />
              <div className="w-16 h-16 rounded-2xl bg-rose-600 flex items-center justify-center mb-6 shadow-lg shadow-rose-500/20 transform group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-300">
                <Scissors className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">Song Editor</h3>
              <p className="text-xs text-slate-500 font-medium leading-relaxed max-w-[200px]">
                Crop audio snippets, fetch years, and add new tracks.
              </p>
              <div className="mt-6 px-5 py-2 bg-slate-800 text-slate-200 group-hover:text-white group-hover:bg-rose-600 border border-white/5 group-hover:border-rose-500 rounded-xl font-black uppercase text-[10px] tracking-wider transform group-hover:translate-y-[-2px] transition-all duration-300">
                Open Editor
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full text-center py-8 z-10 border-t border-white/5 bg-slate-950">
        <p className="text-[9px] font-black uppercase tracking-widest text-slate-600">
          Created with Passion for music lovers
        </p>
      </footer>
    </div>
  );
};

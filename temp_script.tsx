import { useStore } from '../store/useStore';
import { Play, Copy, KeyRound, ExternalLink, ShieldCheck, Clock, CreditCard } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Modal } from '../components/Modal';

export function Script() {
  const activeGame = useStore(state => state.getActiveGame());
  const IconComponent = (Icons as unknown as Record<string, React.ElementType>)[activeGame.icon] || Icons.Gamepad2;
  const [isLoadstringModalOpen, setIsLoadstringModalOpen] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // You could add a toast notification here
  };

  return (
    <div className="flex flex-col h-full max-w-[1000px] mx-auto relative">
      {/* Dynamic Background Glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b ${activeGame.gradientColors.from} to-transparent opacity-10 blur-[100px] pointer-events-none`} />

      {/* Header Info */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10"
      >
        <div className="flex items-center gap-6">
          <div className={`w-[88px] h-[88px] rounded-[24px] bg-gradient-to-br ${activeGame.gradientColors.from} ${activeGame.gradientColors.to} flex items-center justify-center ${activeGame.gradientColors.shadow} shrink-0`}>
            <IconComponent size={40} className="text-white" />
          </div>
          <div>
            <h1 className="text-[48px] font-black text-white leading-none tracking-tight mb-3 uppercase">
              {activeGame.name}
            </h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-[#18181b] px-3 py-1.5 rounded-lg border border-white/5">
                <ShieldCheck size={14} className={activeGame.status === 'UNDETECTED' ? 'text-[#00d2ff]' : 'text-yellow-500'} />
                <span className={`text-[11px] font-bold tracking-widest ${activeGame.status === 'UNDETECTED' ? 'text-[#00d2ff]' : 'text-yellow-500'}`}>
                  {activeGame.status}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#18181b] px-3 py-1.5 rounded-lg border border-white/5">
                <Clock size={14} className="text-gray-400" />
                <span className="text-[11px] font-bold tracking-widest text-gray-400">
                  UPDATED: {activeGame.lastUpdated.toUpperCase()}
                </span>
              </div>
              <span className="text-[13px] text-gray-500 font-bold tracking-widest px-2 py-1 bg-white/5 rounded-md">
                {activeGame.version}
              </span>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setIsLoadstringModalOpen(true)}
          className={`bg-gradient-to-r ${activeGame.gradientColors.from} ${activeGame.gradientColors.to} text-white font-black py-6 px-12 rounded-[20px] flex items-center justify-center gap-4 transition-all hover:scale-[1.03] active:scale-95 shadow-[0_0_50px_rgba(var(--tw-gradient-from),0.4)] relative group overflow-hidden w-full md:w-auto mt-6 md:mt-0`}
          style={{ boxShadow: `0 0 50px ${activeGame.themeColor}80` }}
        >
          <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 ease-in-out" />
          <Play fill="currentColor" size={28} />
          <span className="tracking-widest text-[18px] uppercase drop-shadow-lg">GET SCRIPT</span>
        </button>
      </motion.div>

      {/* Main Content Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-4"
      >
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* Description */}
          <div className="bg-[#111114] border border-white/5 rounded-[24px] p-8">
            <h3 className="text-[14px] font-black text-gray-500 tracking-widest uppercase mb-4">About Script</h3>
            <p className="text-gray-300 text-[16px] leading-relaxed">
              {activeGame.description}
            </p>
          </div>

          {/* Premium Features Placeholder */}
          <div className="bg-gradient-to-br from-[#18181b] to-[#111114] border border-white/5 rounded-[24px] p-8 relative overflow-hidden">
             <div
               className="absolute top-0 right-0 w-64 h-64 blur-[80px] pointer-events-none opacity-20"
               style={{ backgroundColor: activeGame.themeColor }}
             />
             <h3
               className="text-[14px] font-black tracking-widest uppercase mb-6 flex items-center gap-2"
               style={{ color: activeGame.themeColor }}
             >
                <KeyRound size={16} /> Premium Access
             </h3>
             <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2 border border-white/5">
                   <span className="text-2xl font-black text-white">$5.00</span>
                   <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Lifetime</span>
                </div>
                <div className="bg-white/5 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-3 border border-white/5">
                   <div className="flex gap-3 text-gray-400">
                     <CreditCard size={24} />
                     {/* Add more payment icons if needed */}
                   </div>
                   <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Crypto / Card / PayPal</span>
                </div>
             </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
           {/* Supported Executors */}
           <div className="bg-[#111114] border border-white/5 rounded-[24px] p-6 flex flex-col gap-4">
              <h3 className="text-[12px] font-black text-gray-500 tracking-widest uppercase">Supported Executors</h3>
              <div className="flex flex-wrap gap-2">
                 {[
                   { name: 'Synapse Z', url: 'https://synapsez.net' },
                   { name: 'Krampus', url: 'https://krampus.gg' },
                   { name: 'Wave', url: 'https://getwave.gg' },
                   { name: 'RoExec', url: 'https://roexec.com' }
                 ].map(exe => (
                   <a
                     key={exe.name}
                     href={exe.url}
                     target="_blank"
                     rel="noreferrer"
                     className="text-[11px] font-bold text-gray-300 transition-colors bg-white/5 px-3 py-1.5 rounded-md border border-white/5 cursor-pointer hover:bg-white/10"
                     style={{ '--hover-color': activeGame.themeColor } as any}
                     onMouseEnter={(e) => (e.currentTarget.style.color = activeGame.themeColor)}
                     onMouseLeave={(e) => (e.currentTarget.style.color = '')}
                     onFocus={(e) => (e.currentTarget.style.color = activeGame.themeColor)}
                     onBlur={(e) => (e.currentTarget.style.color = '')}
                   >
                     {exe.name}
                   </a>
                 ))}
              </div>
           </div>

           {/* Game Stats Banner */}
           <div className="bg-[#111114] border border-white/5 rounded-[24px] p-6 flex flex-col gap-4 relative overflow-hidden group">
              <div className={`absolute -right-10 -top-10 w-32 h-32 bg-gradient-to-br ${activeGame.gradientColors.from} ${activeGame.gradientColors.to} opacity-5 blur-[40px] group-hover:opacity-10 transition-opacity duration-500`} />
              <h3 className="text-[12px] font-black text-gray-500 tracking-widest uppercase flex items-center gap-2">
                <Icons.BarChart2 size={14} />
                Game Stats
              </h3>
              <div className="flex flex-col gap-3 relative z-10">
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Active Players</span>
                    <span className="text-[12px] font-black text-white">45.2K</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Total Visits</span>
                    <span className="text-[12px] font-black" style={{ color: activeGame.themeColor }}>8.4B+</span>
                 </div>
                 <div className="flex justify-between items-center bg-white/[0.02] px-3 py-2.5 rounded-lg border border-white/5 hover:bg-white/5 transition-colors">
                    <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase">Last Updated</span>
                    <span className="text-[12px] font-black text-[#22c55e]">{activeGame.lastUpdated}</span>
                 </div>

                 {activeGame.robloxPlaceId && (
                   <a
                     href={`roblox://experiences/start?placeId=${activeGame.robloxPlaceId}`}
                     className="mt-2 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-black text-sm uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 text-white"
                     style={{
                       background: `linear-gradient(to right, ${activeGame.themeColor}80, ${activeGame.themeColor})`,
                       boxShadow: `0 4px 15px ${activeGame.themeColor}40`
                     }}
                   >
                     <Play size={16} fill="currentColor" />
                     Join Game
                   </a>
                 )}
              </div>
           </div>
        </div>
      </motion.div>

      {/* Loadstring Modal */}
      <Modal
        isOpen={isLoadstringModalOpen}
        onClose={() => setIsLoadstringModalOpen(false)}
        title="GET SCRIPT"
        accentColor={activeGame.themeColor}
        maxWidth="max-w-3xl"
      >
        <div className="flex flex-col gap-8 w-full">
          {/* Code Block */}
          <div className="bg-[#0a0a0c] rounded-2xl p-6 border border-white/10 relative group shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="text-[13px] font-mono break-all leading-relaxed flex-1 selection:bg-white/20 text-[#a9b7c6]">
              {/* Basic Luau Syntax Highlighting */}
              <span className="text-[#cc7832]">loadstring</span>
              <span className="text-[#a9b7c6]">(</span>
              <span className="text-[#9876aa]">game</span>
              <span className="text-[#a9b7c6]">:</span>
              <span className="text-[#ffc66d]">HttpGet</span>
              <span className="text-[#a9b7c6]">(</span>
              <span className="text-[#6a8759]">"{activeGame.loadstring.match(/"([^"]+)"/)?.[1] || ''}"</span>
              <span className="text-[#a9b7c6]">))()</span>
            </div>
            <button
              onClick={() => copyToClipboard(activeGame.loadstring)}
              className="px-5 py-3 md:p-4 bg-white/[0.03] hover:bg-white/[0.08] rounded-xl transition-all border border-white/10 shrink-0 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-white/80 hover:text-white group/copy"
              title="Copy Loadstring"
            >
              <Copy size={18} className="group-hover/copy:scale-110 transition-transform" />
              <span className="text-[12px] font-bold uppercase tracking-widest inline">Copy Script</span>
            </button>
          </div>

          {/* Key System Info */}
          {activeGame.keyLink && (
            <div className="bg-[#111114] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden group/keybox shadow-lg">
              <div
                className="absolute inset-0 opacity-10 blur-[30px] rounded-xl"
                style={{ backgroundColor: activeGame.themeColor }}
              />

              <div className="flex items-center gap-5 relative z-10 w-full md:w-auto">
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/[0.03] border border-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.02)] shrink-0 text-white"
                >
                  <KeyRound size={28} />
                </div>
                <div className="flex-1">
                  <h4 className="text-[16px] font-black text-white uppercase tracking-widest mb-1">Key System Active</h4>
                  <p className="text-[13px] font-medium text-gray-400 leading-tight">Authentication required to execute.</p>
                </div>
              </div>

              <div className="flex flex-row items-center gap-4 w-full md:w-auto relative z-10 shrink-0">
                <button
                  onClick={() => copyToClipboard(activeGame.keyLink || '')}
                  className="flex-1 md:flex-none px-6 py-4 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 rounded-xl text-[13px] font-bold text-white/80 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest active:scale-95"
                >
                  <Copy size={18} /> Copy Link
                </button>
                <a
                  href={activeGame.keyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 md:flex-none px-8 py-4 bg-white text-black hover:bg-gray-200 border border-white rounded-xl text-[13px] font-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest active:scale-95 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                >
                  <ExternalLink size={18} /> Get Key
                </a>
              </div>
            </div>
          )}
        </div>
      </Modal>

    </div>
  );
}

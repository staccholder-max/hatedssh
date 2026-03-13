const fs = require('fs');

const file = 'src/pages/Script.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  '<Modal\n        isOpen={isLoadstringModalOpen}\n        onClose={() => setIsLoadstringModalOpen(false)}\n        title="GET SCRIPT"\n        accentColor={activeGame.themeColor}\n      >',
  '<Modal\n        isOpen={isLoadstringModalOpen}\n        onClose={() => setIsLoadstringModalOpen(false)}\n        title="GET SCRIPT"\n        accentColor={activeGame.themeColor}\n        maxWidth="max-w-3xl"\n      >'
);

// We need to improve the spacing of the get script popup
const searchStr = `<div className="flex flex-col gap-6 max-w-2xl w-full">`;
const replaceStr = `<div className="flex flex-col gap-8 w-full">`;

content = content.replace(searchStr, replaceStr);

// Change the button designs in the loadstring modal to be a "nice looking normal design" and not strictly rely on the active game theme colors
const codeBoxSearchStr = `<div className="bg-[#0d0d0f] rounded-xl p-5 border border-white/10 relative group shadow-inner flex items-center justify-between gap-4">`;
const codeBoxReplaceStr = `<div className="bg-[#0a0a0c] rounded-2xl p-6 border border-white/10 relative group shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />`;

content = content.replace(codeBoxSearchStr, codeBoxReplaceStr);

const copyLoadstringBtnSearchStr = `<button
              onClick={() => copyToClipboard(activeGame.loadstring)}
              className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/5 shrink-0 hover:scale-105 active:scale-95 flex items-center gap-2"
              title="Copy Loadstring"
            >
              <Copy size={18} />
              <span className="text-[11px] font-bold uppercase tracking-widest hidden sm:inline">Copy</span>
            </button>`;

const copyLoadstringBtnReplaceStr = `<button
              onClick={() => copyToClipboard(activeGame.loadstring)}
              className="px-5 py-3 md:p-4 bg-white/[0.03] hover:bg-white/[0.08] rounded-xl transition-all border border-white/10 shrink-0 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-white/80 hover:text-white group/copy"
              title="Copy Loadstring"
            >
              <Copy size={18} className="group-hover/copy:scale-110 transition-transform" />
              <span className="text-[12px] font-bold uppercase tracking-widest inline">Copy Script</span>
            </button>`;

content = content.replace(copyLoadstringBtnSearchStr, copyLoadstringBtnReplaceStr);

// Key system box
const keyBoxSearchStr = `<div className="bg-gradient-to-br from-[#18181b] to-[#111114] border border-white/10 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-visible">`;
const keyBoxReplaceStr = `<div className="bg-[#111114] border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative overflow-hidden group/keybox shadow-lg">`;

content = content.replace(keyBoxSearchStr, keyBoxReplaceStr);

const keySystemButtonsSearchStr = `<div className="flex flex-row items-center gap-3 w-full md:w-auto relative z-10 shrink-0">
                <button
                  onClick={() => copyToClipboard(activeGame.keyLink || '')}
                  className="flex-1 md:flex-none px-5 py-3.5 bg-black/40 hover:bg-black/60 border border-white/10 rounded-xl text-xs font-bold text-gray-300 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest shadow-inner active:scale-95"
                >
                  <Copy size={16} /> Link
                </button>
                <a
                  href={activeGame.keyLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 md:flex-none px-6 py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest active:scale-95 text-[#0d0d0f]"
                  style={{
                    background: \`linear-gradient(to right, \${activeGame.themeColor}dd, \${activeGame.themeColor})\`,
                    boxShadow: \`0 0 20px \${activeGame.themeColor}60\`
                  }}
                >
                  <ExternalLink size={16} /> Get Key
                </a>
              </div>`;

const keySystemButtonsReplaceStr = `<div className="flex flex-row items-center gap-4 w-full md:w-auto relative z-10 shrink-0">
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
              </div>`;
content = content.replace(keySystemButtonsSearchStr, keySystemButtonsReplaceStr);


fs.writeFileSync(file, content);

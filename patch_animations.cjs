const fs = require('fs');

const featuresFile = 'src/pages/Features.tsx';
let featuresContent = fs.readFileSync(featuresFile, 'utf8');

// The main view for features doesn't have an outer framer-motion container to animate entry.
// We'll wrap the features header with a futuristic entrance as well.
const headerSearchStr = `<div className="flex justify-between items-center mb-10 mt-2">
        <div>
          <h1 className="text-[42px] font-bold text-white mb-1 tracking-tight">FEATURES</h1>
          <p className="text-gray-400 text-[15px]">Capabilities currently loaded for <span className="font-bold" style={{ color: activeGame.themeColor }}>{activeGame.name}</span>.</p>
        </div>
      </div>`;

const headerReplaceStr = `<motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center mb-10 mt-2"
      >
        <div>
          <h1 className="text-[42px] font-black text-white mb-1 tracking-tight">FEATURES</h1>
          <p className="text-gray-400 text-[15px]">Capabilities currently loaded for <span className="font-bold" style={{ color: activeGame.themeColor }}>{activeGame.name}</span>.</p>
        </div>
      </motion.div>`;

featuresContent = featuresContent.replace(headerSearchStr, headerReplaceStr);

// Enhance the card hover effect and design
const cardSearchStr = `className="bg-[#111114] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors group relative overflow-hidden cursor-pointer"`;

const cardReplaceStr = `className="bg-[#111114] border border-white/5 rounded-3xl p-6 hover:border-white/10 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1 group relative overflow-hidden cursor-pointer"`;

featuresContent = featuresContent.replace(cardSearchStr, cardReplaceStr);

fs.writeFileSync(featuresFile, featuresContent);


const scriptFile = 'src/pages/Script.tsx';
let scriptContent = fs.readFileSync(scriptFile, 'utf8');

const scriptHeaderSearchStr = `<div className="flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between mb-12 mt-2">
        <div className="flex items-center gap-6 relative z-10">`;

const scriptHeaderReplaceStr = `<motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row gap-10 items-start lg:items-center justify-between mb-12 mt-2"
      >
        <div className="flex items-center gap-6 relative z-10">`;

scriptContent = scriptContent.replace(scriptHeaderSearchStr, scriptHeaderReplaceStr);
scriptContent = scriptContent.replace(`</button>\n      </div>\n\n      {/* Main Content Details */}`, `</button>\n      </motion.div>\n\n      {/* Main Content Details */}`);

const scriptGridSearchStr = `<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-4">`;

const scriptGridReplaceStr = `<motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10 mt-4"
      >`;

scriptContent = scriptContent.replace(scriptGridSearchStr, scriptGridReplaceStr);
scriptContent = scriptContent.replace(`</a>\n                 )}\n              </div>\n           </div>\n        </div>\n      </div>`, `</a>\n                 )}\n              </div>\n           </div>\n        </div>\n      </motion.div>`);

fs.writeFileSync(scriptFile, scriptContent);


const newsFile = 'src/components/NewsWidget.tsx';
let newsContent = fs.readFileSync(newsFile, 'utf8');

// Make the latest intel item hover effect more premium
const newsItemSearchStr = `className="group bg-[#18181b] border border-white/5 rounded-2xl p-4 hover:border-white/10 transition-colors cursor-pointer flex flex-col"`;

const newsItemReplaceStr = `className="group bg-[#18181b] border border-white/5 rounded-2xl p-4 hover:bg-[#1f1f23] hover:border-white/10 transition-all duration-300 cursor-pointer flex flex-col"`;

newsContent = newsContent.replace(newsItemSearchStr, newsItemReplaceStr);

fs.writeFileSync(newsFile, newsContent);

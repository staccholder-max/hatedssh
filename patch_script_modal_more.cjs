const fs = require('fs');

const file = 'src/pages/Script.tsx';
let content = fs.readFileSync(file, 'utf8');

// Also make the key background better, not colored completely, but neutral
const keyBoxSearchStr = `className="w-14 h-14 rounded-xl flex items-center justify-center bg-black/40 border border-white/5 shadow-inner shrink-0"
                  style={{ color: activeGame.themeColor }}`;

const keyBoxReplaceStr = `className="w-16 h-16 rounded-2xl flex items-center justify-center bg-white/[0.03] border border-white/10 shadow-[inset_0_2px_10px_rgba(255,255,255,0.02)] shrink-0 text-white"`;

content = content.replace(keyBoxSearchStr, keyBoxReplaceStr);

fs.writeFileSync(file, content);

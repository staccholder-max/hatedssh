const fs = require('fs');

const file = 'temp_script.tsx';
let content = fs.readFileSync(file, 'utf8');

// I replaced <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10">
// with <motion.div ...> but previously I replaced it correctly or incorrectly.
// Let's check `src/pages/Script.tsx` for `</motion.div>` locations to see if there's a mismatch.

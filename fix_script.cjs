const fs = require('fs');

const file = 'src/pages/Script.tsx';
let content = fs.readFileSync(file, 'utf8');

// I notice line 62 has </motion.div> but I didn't successfully replace the opening tag for the header on line 24, wait, it says `flex flex-col lg:flex-row gap-10...` in my earlier replacement, but here it's `flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10`. I replaced the wrong string!

content = content.replace(`<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10">`, `<motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 md:gap-0 mb-12 relative z-10"
      >`);

if (!content.includes('import { motion }')) {
    content = content.replace(`import { useState } from 'react';`, `import { useState } from 'react';\nimport { motion } from 'framer-motion';`);
}

fs.writeFileSync(file, content);

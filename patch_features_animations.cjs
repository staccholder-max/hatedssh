const fs = require('fs');

const file = 'src/pages/Features.tsx';
let content = fs.readFileSync(file, 'utf8');

// The modal animation was using `scale: 0.95` whereas the main modal uses `scale: 0.9` and spring transition
// We'll update the feature modal animation to be more futuristic and premium.
const searchStr = `<motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}`;

const replaceStr = `<motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}`;

content = content.replace(searchStr, replaceStr);

fs.writeFileSync(file, content);

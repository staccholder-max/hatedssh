const fs = require('fs');

const file = 'src/components/Modal.tsx';
let content = fs.readFileSync(file, 'utf8');

content = content.replace(
  'interface ModalProps {',
  'interface ModalProps {\n  maxWidth?: string;'
);

content = content.replace(
  'export function Modal({ isOpen, onClose, title, children, accentColor = \'#6366f1\' }: ModalProps) {',
  'export function Modal({ isOpen, onClose, title, children, accentColor = \'#6366f1\', maxWidth = \'max-w-lg\' }: ModalProps) {'
);

content = content.replace(
  'className="w-full max-w-lg bg-[#111114]',
  'className={`w-full ${maxWidth} bg-[#111114]'
);

content = content.replace(
  'border border-white/10 rounded-2xl shadow-2xl pointer-events-auto relative overflow-hidden"',
  'border border-white/10 rounded-2xl shadow-2xl pointer-events-auto relative overflow-hidden`}'
);

fs.writeFileSync(file, content);

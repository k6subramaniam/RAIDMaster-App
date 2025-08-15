import React from 'react';
import { motion } from 'framer-motion';
import { Menu, ArrowLeft, Bell, Search } from 'lucide-react';

interface MobileHeaderProps {
  title: string;
  onMenuToggle: () => void;
  onBack?: () => void;
  showBackButton?: boolean;
}

const MobileHeader: React.FC<MobileHeaderProps> = ({
  title,
  onMenuToggle,
  onBack,
  showBackButton = false
}) => {
  return (
    <motion.header
      className="flex items-center justify-between px-4 py-3 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex items-center gap-3">
        {showBackButton && onBack ? (
          <button
            onClick={onBack}
            className="p-2 -ml-2 rounded-lg active:bg-[var(--bg-hover)] transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
        ) : (
          <button
            onClick={onMenuToggle}
            className="p-2 -ml-2 rounded-lg active:bg-[var(--bg-hover)] transition-colors"
          >
            <Menu size={24} />
          </button>
        )}
        <h1 className="text-heading font-bold truncate max-w-[200px]">{title}</h1>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg active:bg-[var(--bg-hover)] transition-colors">
          <Search size={20} />
        </button>
        <button className="p-2 rounded-lg active:bg-[var(--bg-hover)] transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--accent-primary)] rounded-full"></span>
        </button>
      </div>
    </motion.header>
  );
};

export default MobileHeader;
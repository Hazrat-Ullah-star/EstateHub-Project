import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop blur */}
      <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Box */}
      <div className="glass-modal w-full max-w-lg relative z-10 flex flex-col p-6 max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
          <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          <Button variant="ghost" onClick={onClose} className="p-1 min-w-0">
            <X className="h-5 w-5 text-slate-500 hover:text-slate-800" />
          </Button>
        </div>
        
        {/* Content */}
        <div className="text-sm text-slate-700 flex-1">{children}</div>
      </div>
    </div>
  );
};

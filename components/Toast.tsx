import React, { useEffect } from 'react';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type = 'success', onClose, duration = 3000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const bgStyles = {
    success: 'bg-purple-800 text-purple-50 border-purple-500/60 dark:bg-[#190b30] dark:text-purple-100 dark:border-purple-500/50 dark:shadow-[0_0_24px_-4px_rgba(168,85,247,0.5)]',
    error: 'bg-red-800 text-red-50 border-red-700 dark:bg-red-950 dark:text-red-100 dark:border-red-800',
    info: 'bg-[#1a0d30] text-purple-50 border-purple-500/40 dark:bg-[#120924] dark:text-purple-100 dark:border-purple-500/40',
  }[type];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border shadow-xl transition-all duration-200 transform translate-y-0 text-sm font-medium ${bgStyles}`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-2 p-1 rounded-md hover:bg-black/20 focus:outline-none focus:ring-2 focus:ring-white/50"
        aria-label="Tutup notifikasi"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

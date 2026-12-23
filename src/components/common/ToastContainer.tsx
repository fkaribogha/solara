import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { useUI } from '../../context/UIContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useUI();

  return (
    <div
      className="fixed bottom-20 md:bottom-6 left-4 right-4 sm:left-auto sm:right-6 z-[90] flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto flex items-center gap-3 bg-[#111111] text-white px-4 py-3 text-sm shadow-xl min-w-[260px] max-w-sm border border-white/10"
          >
            {toast.type === 'success' && (
              <span className="w-5 h-5 rounded-full bg-emerald-600/90 flex items-center justify-center shrink-0">
                <Check className="w-3 h-3 text-white" strokeWidth={2.5} />
              </span>
            )}
            {toast.type === 'info' && (
              <Info className="w-4 h-4 text-[#F264B6] shrink-0" strokeWidth={2} />
            )}
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-white/60 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
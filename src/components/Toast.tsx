import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import type { ToastMessage } from '../types/game';

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const Icon =
    toast.tone === 'warning'
      ? AlertTriangle
      : toast.tone === 'success'
        ? CheckCircle2
        : Info;

  const borderColor =
    toast.tone === 'warning'
      ? 'border-[#ff8f24]/60'
      : toast.tone === 'success'
        ? 'border-[#18d470]/60'
        : 'border-[#24c9f7]/60';

  const iconColor =
    toast.tone === 'warning'
      ? 'text-[#ff8f24]'
      : toast.tone === 'success'
        ? 'text-[#18d470]'
        : 'text-[#24c9f7]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-2rem)] max-w-md bg-[#161c28]/95 backdrop-blur-md border ${borderColor} rounded-2xl px-4 py-3 shadow-2xl flex items-start gap-3 animate-toast-slide`}
    >
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColor}`} />
      <p className="flex-1 text-[13.5px] font-semibold leading-snug text-white">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Bildirimi kapat"
        className="text-white/50 hover:text-white transition-colors p-0.5"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="no-print fixed bottom-20 right-4 md:bottom-6 md:right-6 z-30 w-10 h-10 rounded-full border flex items-center justify-center cursor-pointer transition-all hover:bg-[var(--bg-hover)] animate-toast-in"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
        boxShadow: 'var(--shadow-card)',
      }}
      title="Lên đầu trang"
      aria-label="Lên đầu trang"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}

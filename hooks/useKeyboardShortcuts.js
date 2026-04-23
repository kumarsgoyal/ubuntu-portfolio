import { useEffect } from 'react';

export const useKeyboardShortcuts = (callbacks) => {
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Super key (Meta/Windows key) combinations
      if (e.metaKey || e.key === 'Meta') {
        e.preventDefault();
        if (callbacks.onSuper) callbacks.onSuper();
        return;
      }

      // Alt + Tab (switch between windows)
      if (e.altKey && e.key === 'Tab') {
        e.preventDefault();
        if (callbacks.onAltTab) callbacks.onAltTab();
        return;
      }

      // Alt + F4 (close current window)
      if (e.altKey && e.key === 'F4') {
        e.preventDefault();
        if (callbacks.onAltF4) callbacks.onAltF4();
        return;
      }

      // Ctrl + Alt + T (open terminal)
      if (e.ctrlKey && e.altKey && e.key === 't') {
        e.preventDefault();
        if (callbacks.onCtrlAltT) callbacks.onCtrlAltT();
        return;
      }

      // Ctrl + Alt + L (lock screen)
      if (e.ctrlKey && e.altKey && e.key === 'l') {
        e.preventDefault();
        if (callbacks.onCtrlAltL) callbacks.onCtrlAltL();
        return;
      }

      // Escape (close context menu or dialogs)
      if (e.key === 'Escape') {
        if (callbacks.onEscape) callbacks.onEscape();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [callbacks]);
};

export default useKeyboardShortcuts;

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Fullscreen support across browsers, with a graceful CSS fallback.
 *
 * - Standard Fullscreen API (`requestFullscreen`) with the WebKit prefix used by
 *   older Safari (`webkitRequestFullscreen`).
 * - iPhone Safari has no element fullscreen, so we fall back to a "focus mode"
 *   class on <html> that hides browser chrome as much as CSS allows and lets the
 *   app fill the viewport. The player gets the same immersive layout either way.
 * - Locking to landscape is attempted only on phones, and failure is ignored.
 */

const FOCUS_MODE_CLASS = 'chnu-focus-mode';

function getDocEl() {
  return typeof document !== 'undefined' ? document.documentElement : null;
}

function nativeElement() {
  const el = getDocEl();
  if (!el) return null;
  return (
    el.requestFullscreen ||
    el.webkitRequestFullscreen ||
    el.mozRequestFullScreen ||
    el.msRequestFullscreen ||
    null
  );
}

function currentFullscreenElement() {
  if (typeof document === 'undefined') return null;
  return (
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.mozFullScreenElement ||
    document.msFullscreenElement ||
    null
  );
}

function supportsNative() {
  return Boolean(nativeElement());
}

/** True when the hardware is a phone (where we try to lock landscape). */
function isPhone() {
  if (typeof navigator === 'undefined') return false;
  return /android|iphone|ipod|mobile/i.test(navigator.userAgent);
}

async function tryLandscapeLock() {
  if (!isPhone()) return;
  try {
    const orientation = typeof screen !== 'undefined' ? screen.orientation : null;
    if (orientation && typeof orientation.lock === 'function') {
      await orientation.lock('landscape');
    }
  } catch {
    // Not supported / not allowed (needs user gesture, desktop, iOS). Harmless.
  }
}

function tryUnlockOrientation() {
  try {
    const orientation = typeof screen !== 'undefined' ? screen.orientation : null;
    if (orientation && typeof orientation.unlock === 'function') orientation.unlock();
  } catch {
    /* ignore */
  }
}

export function useFullscreen() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const supported = supportsNative();

  // Keep state in sync with real browser changes (Esc, swipe, F11, etc.)
  useEffect(() => {
    const sync = () => {
      const active = Boolean(currentFullscreenElement());
      setIsFullscreen(active);
      // If the browser left fullscreen, drop the focus-mode fallback too.
      if (!active) {
        setIsFocusMode((prev) => {
          if (!prev) return prev;
          getDocEl()?.classList.remove(FOCUS_MODE_CLASS);
          return false;
        });
      }
    };

    const events = [
      'fullscreenchange',
      'webkitfullscreenchange',
      'mozfullscreenchange',
      'MSFullscreenChange',
    ];
    events.forEach((e) => document.addEventListener(e, sync));
    sync();

    return () => events.forEach((e) => document.removeEventListener(e, sync));
  }, []);

  // Never leave the focus-mode class behind if the app unmounts.
  useEffect(
    () => () => {
      getDocEl()?.classList.remove(FOCUS_MODE_CLASS);
    },
    []
  );

  const enterFocusMode = useCallback(() => {
    getDocEl()?.classList.add(FOCUS_MODE_CLASS);
    setIsFocusMode(true);
  }, []);

  const exitFocusMode = useCallback(() => {
    getDocEl()?.classList.remove(FOCUS_MODE_CLASS);
    setIsFocusMode(false);
  }, []);

  const enter = useCallback(async () => {
    const el = getDocEl();
    const request = nativeElement();

    if (el && request) {
      try {
        await request.call(el, { navigationUI: 'hide' });
        setIsFullscreen(true);
        await tryLandscapeLock();
        return true;
      } catch {
        // Safari refuses with a non-Promise or throws on unsupported options.
        try {
          await request.call(el);
          setIsFullscreen(true);
          await tryLandscapeLock();
          return true;
        } catch {
          // fall through to focus mode
        }
      }
    }

    enterFocusMode();
    return true;
  }, [enterFocusMode]);

  const exit = useCallback(async () => {
    const doc = typeof document !== 'undefined' ? document : null;
    try {
      if (currentFullscreenElement() && doc) {
        const exitFn =
          doc.exitFullscreen ||
          doc.webkitExitFullscreen ||
          doc.mozCancelFullScreen ||
          doc.msExitFullscreen;
        if (exitFn) await exitFn.call(doc);
      }
    } catch {
      /* ignore */
    }
    tryUnlockOrientation();
    exitFocusMode();
    setIsFullscreen(false);
  }, [exitFocusMode]);

  const toggle = useCallback(async () => {
    if (currentFullscreenElement() || isFocusMode) return exit();
    return enter();
  }, [enter, exit, isFocusMode]);

  // F11 / Cmd+Ctrl+F style shortcuts already toggle fullscreen; keep Enter/Esc
  // predictable by letting Esc exit our focus-mode fallback too.
  useEffect(() => {
    if (!isFocusMode) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') exitFocusMode();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFocusMode, exitFocusMode]);

  return {
    isFullscreen: isFullscreen || isFocusMode,
    isFocusMode,
    supported,
    enter,
    exit,
    toggle,
  };
}

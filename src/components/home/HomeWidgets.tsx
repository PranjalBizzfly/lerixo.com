// Home page only: the Current Deals popup and the Ask Me chatbot.
// Both render on <body>, so they sit outside the page layout and the page-enter transform cannot shift them.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AskMe } from './AskMe';
import { DealsPopup } from './DealsPopup';
import './homeWidgets.css';

const KEY = 'wt-home-deals-seen';
const DELAY = 1500;

const seen = () => { try { return sessionStorage.getItem(KEY) === '1'; } catch { return false; } };
const markSeen = () => { try { sessionStorage.setItem(KEY, '1'); } catch { /* storage blocked: it may show again */ } };

export function HomeWidgets() {
  const [mounted, setMounted] = useState(false);
  const [due, setDue] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (seen()) return;
    const t = window.setTimeout(() => setDue(true), DELAY);
    return () => window.clearTimeout(t);
  }, []);

  // Never interrupt a chat: if one is already open, the popup waits until it is closed.
  const popupOpen = due && !chatOpen;
  useEffect(() => { if (popupOpen) markSeen(); }, [popupOpen]);

  if (!mounted) return null;
  return createPortal(
    <>
      {popupOpen && <DealsPopup onClose={() => setDue(false)} />}
      <AskMe open={chatOpen} setOpen={setChatOpen} hidden={popupOpen} />
    </>,
    document.body,
  );
}

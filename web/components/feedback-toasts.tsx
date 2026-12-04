'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AulenoIllustration, type AulenoScene } from '@/components/auleno-art';
import { NotificationIcon, type NotificationIconName } from '@/components/notification-icon';
import { aulenoBrand } from '@/lib/brand';
import { appendFeedback, feedbackDismissDelay, type FeedbackKind } from '@/lib/feedback-queue';

export type FeedbackAction = { label: string; onClick: () => void | Promise<void> };
export type FeedbackMessage = {
  title: string;
  detail?: string;
  kind?: FeedbackKind;
  interruptsFocus?: boolean;
  icon?: NotificationIconName;
  illustration?: AulenoScene;
  action?: FeedbackAction;
};
type Toast = FeedbackMessage & { id: number };

/** A bounded, accessible notification queue. Errors are never dismissed by a timer. */
export function useFeedbackToasts() {
  const [messages, setMessages] = useState<Toast[]>([]);
  const sequence = useRef(0);
  const timers = useRef(new Map<number, number>());
  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setMessages(previous => previous.filter(message => message.id !== id));
  }, []);
  const notify = useCallback((message: FeedbackMessage) => {
    const id = ++sequence.current;
    setMessages(previous => appendFeedback(previous, { ...message, id }));
    const delay = feedbackDismissDelay(message.kind, !!message.action);
    if (delay !== null) {
      const expire = () => {
        if (document.activeElement?.closest(`[data-feedback-id="${id}"]`)) {
          timers.current.set(id, window.setTimeout(expire, 1000));
        } else dismiss(id);
      };
      timers.current.set(id, window.setTimeout(expire, delay));
    }
    return id;
  }, [dismiss]);
  useEffect(() => () => {
    for (const timer of timers.current.values()) window.clearTimeout(timer);
    timers.current.clear();
  }, []);
  const clearAll = useCallback(() => {
    for (const timer of timers.current.values()) window.clearTimeout(timer);
    timers.current.clear();
    setMessages([]);
  }, []);
  return { messages, notify, dismiss, clearAll };
}

type Announcement = { id: number; text: string };

export function FeedbackToasts({ messages, dismiss, restoreFocus }: {
  messages: Toast[]; dismiss: (id: number) => void; restoreFocus: () => void;
}) {
  const previousFocus = useRef<HTMLElement | null>(null);
  const lastAnnounced = useRef(0);
  const [polite, setPolite] = useState<Announcement | null>(null);
  const [urgent, setUrgent] = useState<Announcement | null>(null);

  useEffect(() => {
    if (!messages.some(message => message.kind !== 'error')) setPolite(null);
    if (!messages.some(message => message.kind === 'error')) setUrgent(null);
    const added = messages.filter(message => message.id > lastAnnounced.current);
    if (!added.length) return;
    const id = Math.max(...added.map(message => message.id));
    lastAnnounced.current = id;
    const text = (queue: Toast[]) => queue.map(message => [message.title, message.detail].filter(Boolean).join('. ')).join('. ');
    const status = text(added.filter(message => message.kind !== 'error'));
    const alert = text(added.filter(message => message.kind === 'error'));
    if (status) setPolite({ id, text: status });
    if (alert) setUrgent({ id, text: alert });
  }, [messages]);

  function close(id: number, element: HTMLElement) {
    const toast = element.closest<HTMLElement>('.study-feedback-toast');
    if (toast?.contains(document.activeElement)) {
      const neighbor = toast.nextElementSibling ?? toast.previousElementSibling;
      const next = neighbor?.querySelector<HTMLButtonElement>('.study-feedback-dismiss');
      const previous = previousFocus.current;
      if (next) next.focus({ preventScroll: true });
      else if (previous?.isConnected && !previous.matches(':disabled') && previous.getClientRects().length) previous.focus({ preventScroll: true });
      else restoreFocus();
    }
    dismiss(id);
  }

  return <>
    <div className="study-feedback-live" role="status" aria-atomic="true">{polite&&<span key={polite.id}>{polite.text}</span>}</div>
    <div className="study-feedback-live" role="alert" aria-atomic="true">{urgent&&<span key={urgent.id}>{urgent.text}</span>}</div>
    {!!messages.length&&<section className="study-feedback-stack" aria-label={`${aulenoBrand.name} notifications`}
      onFocusCapture={event => {
        const from = event.relatedTarget;
        if (from instanceof HTMLElement && !event.currentTarget.contains(from)) previousFocus.current = from;
      }}>
    {messages.map(message => {
      const kind = message.kind ?? 'info';
      return <article key={message.id} data-feedback-id={message.id} data-illustration={message.illustration} className={`study-feedback-toast au-toast-enter is-${kind}`}
        onKeyDown={event => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          close(message.id, event.currentTarget);
        }}>
        {message.illustration
          ? <AulenoIllustration scene={message.illustration}/>
          : <span className="study-feedback-icon"><NotificationIcon name={message.icon ?? kind}/></span>}
        <div className="study-feedback-body">
          <div className="study-feedback-copy">
            <strong>{message.title}</strong>{message.detail && <span>{message.detail}</span>}
          </div>
          {message.action && <button className="study-feedback-action" type="button"
            onClick={event => { close(message.id, event.currentTarget); void message.action?.onClick(); }}>{message.action.label}</button>}
        </div>
        <button type="button" className="study-feedback-dismiss" aria-label={`Dismiss ${message.title}`}
          onClick={event => close(message.id, event.currentTarget)}><X size={16} aria-hidden="true"/></button>
      </article>;
    })}
  </section>}
  </>;
}

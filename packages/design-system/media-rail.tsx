'use client';
import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';

type RailLabels = {previous: string; next: string; of: string; carousel: string};

export function MediaRail({id, title, items, labels, itemClassName = ''}: {
  id: string; title: string; items: ReactNode[]; labels: RailLabels; itemClassName?: string;
}) {
  const rail = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const node = rail.current;
    if (!node) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const first = node.firstElementChild as HTMLElement | null;
        const second = first?.nextElementSibling as HTMLElement | null;
        const step = second && first ? second.offsetLeft - first.offsetLeft : first?.offsetWidth || 1;
        setPosition(Math.min(items.length - 1, Math.round(node.scrollLeft / step)));
        setAtEnd(node.scrollLeft + node.clientWidth >= node.scrollWidth - 2);
      });
    };
    node.addEventListener('scroll', update, {passive: true});
    const resize = new ResizeObserver(update);
    resize.observe(node);
    update();
    return () => {node.removeEventListener('scroll', update); resize.disconnect(); cancelAnimationFrame(frame);};
  }, [items.length]);
  function move(direction: number, keyboard = false) {
    const node = rail.current;
    if (!node) return;
    const first = node.firstElementChild as HTMLElement | null;
    const second = first?.nextElementSibling as HTMLElement | null;
    const step = second && first ? second.offsetLeft - first.offsetLeft : node.clientWidth;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollBy({left: step * direction, behavior: keyboard || reduce ? 'instant' : 'smooth'});
  }
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1, true);
    }
  }
  return <div role="region" aria-label={title} aria-roledescription={labels.carousel}>
    <div className="mb-6 flex items-center justify-between gap-5 border-b border-border pb-5">
      <p className="font-sans text-xs tabular-nums" role="status">{String(position + 1).padStart(2, '0')} {labels.of} {String(items.length).padStart(2, '0')}</p>
      <div className="flex gap-3">
        <button type="button" aria-controls={id} aria-label={labels.previous} disabled={position === 0} onClick={event => move(-1, event.detail === 0)} className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 bg-card text-foreground disabled:cursor-default disabled:opacity-30 motion-safe:transition-colors motion-safe:duration-reveal enabled:hover:bg-muted">←</button>
        <button type="button" aria-controls={id} aria-label={labels.next} disabled={atEnd} onClick={event => move(1, event.detail === 0)} className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 bg-card text-foreground disabled:cursor-default disabled:opacity-30 motion-safe:transition-colors motion-safe:duration-reveal enabled:hover:bg-muted">→</button>
      </div>
    </div>
    <div id={id} ref={rail} tabIndex={0} onKeyDown={onKeyDown} className="relative flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-5 [scrollbar-width:thin] motion-reduce:scroll-auto">
      {items.map((item, index) => <div key={index} className={`min-w-0 shrink-0 snap-start ${itemClassName}`}>{item}</div>)}
    </div>
  </div>;
}

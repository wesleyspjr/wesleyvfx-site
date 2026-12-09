import { useEffect, useRef, type MouseEvent, type TouchEvent } from "react";

/**
 * Faixa infinita arrastável (carrossel de créditos e de logos).
 * - Só anima enquanto está visível na tela (economiza bateria/CPU).
 * - Pausa com o mouse em cima, para dar tempo de ler.
 * O conteúdo da faixa deve estar repetido `copies` vezes.
 */
export function useMarquee<T extends HTMLElement>(speed: number, copies = 4) {
  const trackRef = useRef<T>(null);
  const offset = useRef(0);
  const dragging = useRef(false);
  const hovering = useRef(false);
  const startX = useRef(0);
  const startOffset = useRef(0);

  const loopWidth = () => (trackRef.current ? trackRef.current.scrollWidth / copies : 0);

  const wrap = (value: number) => {
    const w = loopWidth();
    if (w <= 0) return value;
    let v = value;
    while (v <= -w) v += w;
    while (v > 0) v -= w;
    return v;
  };

  const apply = () => {
    if (trackRef.current) trackRef.current.style.transform = `translate3d(${offset.current}px, 0, 0)`;
  };

  useEffect(() => {
    const el = trackRef.current;
    const viewport = el?.parentElement;
    if (!el || !viewport) return;

    let animId = 0;
    let last = 0;

    const loop = (now: number) => {
      const delta = last ? (now - last) / 1000 : 0;
      last = now;
      if (!dragging.current && !hovering.current) {
        offset.current = wrap(offset.current - speed * delta);
        apply();
      }
      animId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (animId) return;
      last = 0;
      animId = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(animId);
      animId = 0;
    };

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    observer.observe(viewport);

    return () => {
      observer.disconnect();
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed]);

  const beginDrag = (x: number) => {
    dragging.current = true;
    startX.current = x;
    startOffset.current = offset.current;
  };
  const moveDrag = (x: number) => {
    if (!dragging.current) return;
    offset.current = wrap(startOffset.current + (x - startX.current));
    apply();
  };
  const endDrag = () => {
    dragging.current = false;
  };

  const handlers = {
    onMouseDown: (e: MouseEvent) => beginDrag(e.pageX),
    onMouseMove: (e: MouseEvent) => {
      if (dragging.current) e.preventDefault();
      moveDrag(e.pageX);
    },
    onMouseUp: endDrag,
    onMouseEnter: () => {
      hovering.current = true;
    },
    onMouseLeave: () => {
      hovering.current = false;
      endDrag();
    },
    onTouchStart: (e: TouchEvent) => beginDrag(e.touches[0].pageX),
    onTouchMove: (e: TouchEvent) => moveDrag(e.touches[0].pageX),
    onTouchEnd: endDrag,
  };

  return { trackRef, handlers };
}

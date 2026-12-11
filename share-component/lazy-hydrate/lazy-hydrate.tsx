"use client";
import React, { Suspense, use, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';

// Defers hydration of server-rendered content until it scrolls near the viewport.
// The server HTML stays visible meanwhile; only the client JS work is postponed.
// On client-side navigations (no server HTML to hydrate) children render immediately.

type Gate = { promise: Promise<void>; resolve: () => void; done: boolean };

const createGate = (done: boolean): Gate => {
  let resolve!: () => void;
  const promise = new Promise<void>((r) => (resolve = r));
  const gate: Gate = { promise, done, resolve: () => { gate.done = true; resolve(); } };
  return gate;
};

const subscribe = () => () => {};

const Wait = ({ gate, children }: { gate: Gate; children: React.ReactNode }) => {
  if (typeof window !== 'undefined' && !gate.done) use(gate.promise);
  return <>{children}</>;
};

export default function LazyHydrate({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const hydrating = useSyncExternalStore(subscribe, () => false, () => true);
  const [gate] = useState(() => createGate(!hydrating));

  useEffect(() => {
    if (gate.done || !ref.current) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        gate.resolve();
        io.disconnect();
      }
    }, { rootMargin: '300px' });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [gate]);

  const content = useMemo(() => (
    <Suspense fallback={null}>
      <Wait gate={gate}>{children}</Wait>
    </Suspense>
  ), [gate, children]);

  return <div ref={ref} className={className}>{content}</div>;
}

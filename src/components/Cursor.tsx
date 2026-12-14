"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useSpring } from "framer-motion";

// Only replace the native cursor for a real mouse, and leave it alone for reduced motion.
const ENABLED_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const DRAGGABLE = '[data-cursor="drag"], .cursor-grab, .cursor-grabbing, [draggable="true"]';
const INTERACTIVE = 'a[href], button:not(:disabled), [role="button"], summary, label[for], select';

interface Shape {
  width: number;
  height: number;
  radius: number;
}

const SQUARE: Shape = { width: 12, height: 12, radius: 2 };
const INTERACTIVE_SHAPE: Shape = { width: 16, height: 16, radius: 3 };
const DRAG_SHAPE: Shape = { width: 18, height: 18, radius: 9 };
const LINE_WIDTH = 3;

const SHAPE_SPRING = { visualDuration: 0.14, bounce: 0.1 };
const PRESS_SPRING = { visualDuration: 0.15, bounce: 0.35 };

function subscribe(onChange: () => void) {
  const query = window.matchMedia(ENABLED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function hasDirectText(el: Element): boolean {
  for (let child = el.firstChild; child; child = child.nextSibling) {
    if (child.nodeType === Node.TEXT_NODE && child.nodeValue?.trim()) return true;
  }
  return false;
}

function textLineAt(range: Range, x: number, y: number): DOMRect | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null;
  };
  const node = doc.caretPositionFromPoint
    ? doc.caretPositionFromPoint(x, y)?.offsetNode
    : document.caretRangeFromPoint?.(x, y)?.startContainer;

  if (!node || node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return null;

  // The caret API snaps to the nearest text, so confirm the pointer is actually on a line of it.
  range.selectNodeContents(node);
  for (const rect of range.getClientRects()) {
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return rect;
  }
  return null;
}

function shapeAt(target: Element | null, range: Range, x: number, y: number): Shape {
  if (target?.closest(DRAGGABLE)) return DRAG_SHAPE;
  if (target?.closest(INTERACTIVE)) return INTERACTIVE_SHAPE;

  const line = target && hasDirectText(target) ? textLineAt(range, x, y) : null;
  if (line) {
    return {
      width: LINE_WIDTH,
      height: line.height,
      radius: LINE_WIDTH / 2,
    };
  }

  return SQUARE;
}

export function Cursor() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(ENABLED_QUERY).matches,
    () => false,
  );

  const cursorRef = useRef<HTMLDivElement>(null);
  const width = useSpring(SQUARE.width, SHAPE_SPRING);
  const height = useSpring(SQUARE.height, SHAPE_SPRING);
  const radius = useSpring(SQUARE.radius, SHAPE_SPRING);
  const scale = useSpring(1, PRESS_SPRING);

  useEffect(() => {
    const element = cursorRef.current;
    if (!enabled || !element) return;

    const cursor = element;
    const root = document.documentElement;
    const range = document.createRange();

    let pointerX = 0;
    let pointerY = 0;
    let lastShape: Shape | null = null;
    let lastTarget: Element | null = null;
    let needsHitTest = false;
    let rafId = 0;

    function updateCursor() {
      rafId = 0;
      if (needsHitTest) {
        lastTarget = document.elementFromPoint(pointerX, pointerY);
        needsHitTest = false;
      }

      const shape = shapeAt(lastTarget, range, pointerX, pointerY);
      cursor.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;

      if (!lastShape) {
        width.jump(shape.width);
        height.jump(shape.height);
        radius.jump(shape.radius);
        cursor.style.visibility = "visible";
        root.classList.add("custom-cursor");
      } else {
        if (shape.width !== lastShape.width) width.set(shape.width);
        if (shape.height !== lastShape.height) height.set(shape.height);
        if (shape.radius !== lastShape.radius) radius.set(shape.radius);
      }
      lastShape = shape;
    }

    function scheduleUpdate() {
      if (rafId === 0) rafId = requestAnimationFrame(updateCursor);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      lastTarget = event.target instanceof Element ? event.target : null;
      scheduleUpdate();
    }

    function onScroll() {
      if (!lastShape && rafId === 0) return;
      needsHitTest = true;
      scheduleUpdate();
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      scale.set(0.7);
    }

    function onPointerUp() {
      scale.set(1);
    }

    function onLeave() {
      lastShape = null;
      needsHitTest = false;
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      scale.jump(1);
      cursor.style.visibility = "hidden";
      root.classList.remove("custom-cursor");
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onLeave);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      onLeave();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onLeave);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, width, height, radius, scale]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="invisible pointer-events-none fixed left-0 top-0 z-[2147483647] will-change-transform"
    >
      <motion.div
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 bg-cursor"
        style={{ width, height, borderRadius: radius, scale }}
      />
    </div>
  );
}

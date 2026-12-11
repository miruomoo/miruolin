"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

// Only replace the native cursor for a real mouse, and leave it alone for reduced motion.
const ENABLED_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

const DRAGGABLE = '[data-cursor="drag"], .cursor-grab, .cursor-grabbing, [draggable="true"]';
const INTERACTIVE = 'a[href], button:not(:disabled), [role="button"], summary, label[for], select';

const SQUARE_SIZE = 10;
const SQUARE_RADIUS = 2;
const INTERACTIVE_SIZE = 14;
const INTERACTIVE_RADIUS = 3;
const DRAG_SIZE = 16;
const DRAG_RADIUS = DRAG_SIZE / 2;
const LINE_WIDTH = 2;

const SHAPE_SPRING = { visualDuration: 0.14, bounce: 0.1 };
const OPACITY_SPRING = { visualDuration: 0.1, bounce: 0 };
const PRESS_SPRING = { visualDuration: 0.15, bounce: 0.35 };

type Mode = "square" | "interactive" | "drag" | "line";

interface Shape {
  mode: Mode;
  width: number;
  height: number;
  radius: number;
  opacity: number;
}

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

function textLineAt(x: number, y: number): DOMRect | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null;
  };
  const node = doc.caretPositionFromPoint
    ? doc.caretPositionFromPoint(x, y)?.offsetNode
    : document.caretRangeFromPoint?.(x, y)?.startContainer;

  if (!node || node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) return null;

  // The caret API snaps to the nearest text, so confirm the pointer is actually on a line of it.
  const range = document.createRange();
  range.selectNodeContents(node);
  for (const rect of range.getClientRects()) {
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return rect;
  }
  return null;
}

function shapeAt(target: Element | null, x: number, y: number): Shape {
  if (target?.closest(DRAGGABLE)) {
    return {
      mode: "drag",
      width: DRAG_SIZE,
      height: DRAG_SIZE,
      radius: DRAG_RADIUS,
      opacity: 1,
    };
  }

  if (target?.closest(INTERACTIVE)) {
    return {
      mode: "interactive",
      width: INTERACTIVE_SIZE,
      height: INTERACTIVE_SIZE,
      radius: INTERACTIVE_RADIUS,
      opacity: 1,
    };
  }

  const line = target && hasDirectText(target) ? textLineAt(x, y) : null;
  if (line) {
    return {
      mode: "line",
      width: LINE_WIDTH,
      height: line.height,
      radius: LINE_WIDTH / 2,
      opacity: 1,
    };
  }

  return {
    mode: "square",
    width: SQUARE_SIZE,
    height: SQUARE_SIZE,
    radius: SQUARE_RADIUS,
    opacity: 1,
  };
}

export function Cursor() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(ENABLED_QUERY).matches,
    () => false,
  );

  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const width = useSpring(SQUARE_SIZE, SHAPE_SPRING);
  const height = useSpring(SQUARE_SIZE, SHAPE_SPRING);
  const radius = useSpring(SQUARE_RADIUS, SHAPE_SPRING);
  const opacity = useSpring(0, OPACITY_SPRING);
  const scale = useSpring(1, PRESS_SPRING);

  const x = useTransform(() => cx.get() - width.get() / 2);
  const y = useTransform(() => cy.get() - height.get() / 2);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    let pointerX = 0;
    let pointerY = 0;
    let visible = false;
    let pendingJump = false;
    let lastTarget: Element | null = null;
    let rafId = 0;

    function updateShape(target: Element | null, jump: boolean) {
      const shape = shapeAt(target, pointerX, pointerY);

      if (jump) {
        width.jump(shape.width);
        height.jump(shape.height);
        radius.jump(shape.radius);
      } else {
        width.set(shape.width);
        height.set(shape.height);
        radius.set(shape.radius);
      }
      opacity.set(shape.opacity);
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      lastTarget = event.target instanceof Element ? event.target : null;

      cx.set(pointerX);
      cy.set(pointerY);

      if (!visible) {
        visible = true;
        pendingJump = true;
      }

      if (rafId === 0) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const jump = pendingJump;
          pendingJump = false;
          updateShape(lastTarget, jump);
        });
      }
    }

    function onScroll() {
      if (!visible) return;
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      pendingJump = false;
      updateShape(document.elementFromPoint(pointerX, pointerY), false);
    }

    function onPointerDown(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      scale.set(0.7);
    }

    function onPointerUp() {
      scale.set(1);
    }

    function onLeave() {
      visible = false;
      pendingJump = false;
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      scale.set(1);
      opacity.set(0);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onLeave);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId !== 0) cancelAnimationFrame(rafId);
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onLeave);
      root.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, cx, cy, width, height, radius, opacity, scale]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[2147483647] bg-highlight"
      style={{ x, y, width, height, borderRadius: radius, opacity, scale }}
    />
  );
}

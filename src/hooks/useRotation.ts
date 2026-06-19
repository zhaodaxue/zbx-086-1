import { useRef, useEffect, useCallback } from 'react';
import { useExhibitStore } from '@/store/useExhibitStore';

interface UseRotationOptions {
  sensitivity?: number;
  inertiaDecay?: number;
  animationDuration?: number;
}

export const useRotation = (options: UseRotationOptions = {}) => {
  const {
    sensitivity = 0.5,
    inertiaDecay = 0.95,
    animationDuration = 800,
  } = options;

  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startRotation = useRef(0);
  const velocity = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const animationFrame = useRef<number | null>(null);
  const animationStart = useRef<number | null>(null);
  const animationFrom = useRef(0);
  const animationTo = useRef(0);

  const { setRotation, clearSelection, targetRotation, isAnimating, setAnimating } =
    useExhibitStore();

  const easeInOutCubic = (t: number): number => {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };

  const animateTo = useCallback(
    (from: number, to: number) => {
      animationFrom.current = from;
      animationTo.current = to;
      animationStart.current = null;
      setAnimating(true);

      const step = (timestamp: number) => {
        if (animationStart.current === null) {
          animationStart.current = timestamp;
        }

        const elapsed = timestamp - animationStart.current;
        const progress = Math.min(elapsed / animationDuration, 1);
        const eased = easeInOutCubic(progress);
        const current = animationFrom.current + (animationTo.current - animationFrom.current) * eased;

        setRotation(current);

        if (progress < 1) {
          animationFrame.current = requestAnimationFrame(step);
        } else {
          setAnimating(false);
          animationFrame.current = null;
        }
      };

      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      animationFrame.current = requestAnimationFrame(step);
    },
    [animationDuration, setRotation, setAnimating]
  );

  useEffect(() => {
    if (targetRotation !== null && isAnimating) {
      const currentRotation = useExhibitStore.getState().rotation;
      animateTo(currentRotation, targetRotation);
    }
  }, [targetRotation, isAnimating, animateTo]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (isAnimating) {
        if (animationFrame.current) {
          cancelAnimationFrame(animationFrame.current);
          animationFrame.current = null;
        }
        setAnimating(false);
      }

      isDragging.current = true;
      startX.current = e.clientX;
      lastX.current = e.clientX;
      lastTime.current = performance.now();
      velocity.current = 0;

      const currentRotation = useExhibitStore.getState().rotation;
      startRotation.current = currentRotation;

      clearSelection();

      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    [clearSelection, isAnimating, setAnimating]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;

      const deltaX = e.clientX - startX.current;
      const rotationDelta = deltaX * sensitivity;
      const newRotation = startRotation.current + rotationDelta;

      setRotation(newRotation);

      const now = performance.now();
      const dt = now - lastTime.current;
      if (dt > 0) {
        const dx = e.clientX - lastX.current;
        velocity.current = (dx * sensitivity) / dt;
      }
      lastX.current = e.clientX;
      lastTime.current = now;
    },
    [sensitivity, setRotation]
  );

  const handlePointerUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;

    if (Math.abs(velocity.current) > 0.01) {
      const inertiaStep = () => {
        velocity.current *= inertiaDecay;

        const currentRotation = useExhibitStore.getState().rotation;
        const newRotation = currentRotation + velocity.current * 16;

        setRotation(newRotation);

        if (Math.abs(velocity.current) > 0.001) {
          animationFrame.current = requestAnimationFrame(inertiaStep);
        } else {
          animationFrame.current = null;
        }
      };

      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
      animationFrame.current = requestAnimationFrame(inertiaStep);
    }
  }, [inertiaDecay, setRotation]);

  useEffect(() => {
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, []);

  return {
    containerRef,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
};

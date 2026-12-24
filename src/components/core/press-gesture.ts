import { useEffect, useMemo, useRef } from "react";
import {
  AnimationCurve,
  TapGestureRecognizer,
  type ViewSpec,
} from "nitro-ui-renderer";

/**
 * Creates a memoized TapGestureRecognizer bound to the latest callback and
 * disposes it when unmounted.
 */
export function useTapGesture(
  onTap?: (view: ViewSpec) => void,
  enabled = true,
): TapGestureRecognizer[] {
  const onTapRef = useRef(onTap);
  onTapRef.current = onTap;

  const recognizer = useMemo(() => new TapGestureRecognizer(), []);

  useEffect(() => {
    recognizer.isEnabled = enabled && onTap !== undefined;
    recognizer.onTap = (_recognizer, view) => {
      onTapRef.current?.(view);
    };
  }, [recognizer, enabled, onTap]);

  useEffect(() => {
    return () => {
      recognizer.dispose();
    };
  }, [recognizer]);

  return useMemo(
    () => (enabled && onTap !== undefined ? [recognizer] : []),
    [enabled, onTap, recognizer],
  );
}

/**
 * Plays a quick tap-feedback opacity pulse on a native view.
 */
export function pulseTapFeedback(view: ViewSpec, minOpacity = 0.72): void {
  view.opacity = minOpacity;
  const animator = view.animate(0.16, AnimationCurve.EaseOut, () => {
    view.opacity = 1;
  });
  animator.startAnimation();
}

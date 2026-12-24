import { useEffect, useRef, useState } from "react";
import { Text, View, type ViewRef } from "nitro-ui-renderer";

import { useAppTheme } from "../theme";
import { pulseTapFeedback, useTapGesture } from "./core/press-gesture";

export interface GeometricShapesProps {
  height?: number;
}

/**
 * Colorful geometric shapes animated on the NitroUI UI thread via
 * `requestAnimationFrame`. Tap the canvas to pause or resume.
 */
export function GeometricShapes({ height = 220 }: GeometricShapesProps) {
  const { colors } = useAppTheme();
  const [paused, setPaused] = useState(false);

  const diamondRef = useRef<ViewRef>(null);
  const circleRef = useRef<ViewRef>(null);
  const pillRef = useRef<ViewRef>(null);
  const leafRef = useRef<ViewRef>(null);
  const ringRef = useRef<ViewRef>(null);

  const elapsedRef = useRef(0);

  const stageTap = useTapGesture((view) => {
    pulseTapFeedback(view, 0.92);
    setPaused((prev) => !prev);
  });

  useEffect(() => {
    if (paused) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsedRef.current += dt;
      const t = elapsedRef.current;

      // 1. Rotating diamond with subtle float
      if (diamondRef.current) {
        diamondRef.current.setRotation((t * 48) % 360);
        diamondRef.current.setTranslation(0, Math.sin(t * 2.1) * 10, 0);
      }

      // 2. Breathing gradient circle
      if (circleRef.current) {
        const s = 1 + Math.sin(t * 2.6) * 0.14;
        circleRef.current.setScale(s, s, 1);
        circleRef.current.setTranslation(Math.cos(t * 1.4) * 6, 0, 0);
      }

      // 3. Orbiting capsule pill
      if (pillRef.current) {
        pillRef.current.setTranslation(
          Math.sin(t * 1.8) * 18,
          Math.cos(t * 1.8) * 12,
          0,
        );
        pillRef.current.setRotation(Math.sin(t * 1.8) * 18);
      }

      // 4. Counter-rotating leaf (asymmetric maskedCorners)
      if (leafRef.current) {
        leafRef.current.setRotation((-t * 36) % 360);
        const s = 1 + Math.cos(t * 2.2) * 0.08;
        leafRef.current.setScale(s, s, 1);
      }

      // 5. Concentric pulsing ring
      if (ringRef.current) {
        const s = 1 - Math.sin(t * 2.6) * 0.16;
        ringRef.current.setScale(s, s, 1);
        ringRef.current.setTranslation(
          Math.cos(t * 1.5) * 10,
          Math.sin(t * 1.5) * 8,
          0,
        );
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused]);

  return (
    <View
      gestureRecognizers={stageTap}
      layout={{
        height,
        borderWidth: 1,
        overflow: "hidden",
        justifyContent: "space-between",
        padding: 16,
      }}
      style={{
        cornerRadius: 20,
        borderColor: colors.outlineVariant,
        background: colors.surfaceContainerLow,
      }}
    >
      <View
        layout={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        {/* Circle + Ring pair */}
        <View layout={{ alignItems: "center", justifyContent: "center" }}>
          <View
            ref={circleRef}
            layout={{ width: 62, height: 62 }}
            style={{
              cornerRadius: 31,
              background: {
                type: "linear-gradient",
                colors: [0x007affff, 0x5856d6ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
              },
              boxShadow: [
                {
                  offsetX: 0,
                  offsetY: 6,
                  blurRadius: 12,
                  color: 0x007aff44,
                },
              ],
            }}
          />
          <View
            ref={ringRef}
            layout={{
              position: "absolute",
              width: 34,
              height: 34,
              borderWidth: 3,
            }}
            style={{
              cornerRadius: 17,
              borderColor: 0xffcc00ff,
            }}
          />
        </View>

        {/* Rotating Gradient Diamond */}
        <View
          ref={diamondRef}
          layout={{ width: 54, height: 54 }}
          style={{
            cornerRadius: 14,
            background: {
              type: "linear-gradient",
              colors: [0xff5a0bff, 0xff2d55ff],
              start: { x: 0, y: 0 },
              end: { x: 1, y: 1 },
            },
            boxShadow: [
              {
                offsetX: 0,
                offsetY: 6,
                blurRadius: 12,
                color: 0xff2d5544,
              },
            ],
          }}
        />

        {/* Leaf + Orbiting Pill column */}
        <View
          layout={{
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <View
            ref={leafRef}
            layout={{ width: 48, height: 48 }}
            style={{
              cornerRadius: 24,
              maskedCorners: ["topLeft", "bottomRight"],
              background: {
                type: "linear-gradient",
                colors: [0xffcc00ff, 0xff9500ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
              },
            }}
          />
          <View
            ref={pillRef}
            layout={{ width: 70, height: 26 }}
            style={{
              cornerRadius: 13,
              background: {
                type: "linear-gradient",
                colors: [0x34c759ff, 0x00c7beff],
                start: { x: 0, y: 0.5 },
                end: { x: 1, y: 0.5 },
              },
            }}
          />
        </View>
      </View>

      <View
        layout={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text
          fontSize={12}
          fontWeight="medium"
          color={colors.onSurfaceVariant}
          numberOfLines={1}
          iosRenderer="core-text"
        >
          NitroUI Native Views
        </Text>
        <Text
          fontSize={12}
          fontWeight="semibold"
          color={colors.primary}
          numberOfLines={1}
          iosRenderer="core-text"
        >
          {paused ? "Paused · Tap to play" : "Live · Tap to pause"}
        </Text>
      </View>
    </View>
  );
}

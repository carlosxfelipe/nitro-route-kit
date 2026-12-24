import { useEffect, useRef, useState } from "react";
import { Text, View, type ViewRef } from "nitro-ui-renderer";

import { pulseTapFeedback, useTapGesture } from "./core/press-gesture";

export interface ColaFizzCardProps {
  height?: number;
}

interface BubbleConfig {
  left: number;
  size: number;
  speed: number;
  phase: number;
  sway: number;
  color: number;
}

const BUBBLES: readonly BubbleConfig[] = [
  { left: 26, size: 12, speed: 58, phase: 0.1, sway: 5, color: 0xffffff55 },
  { left: 72, size: 18, speed: 44, phase: 1.4, sway: 7, color: 0xffe06666 },
  { left: 132, size: 10, speed: 68, phase: 2.2, sway: 4, color: 0xffffff66 },
  { left: 188, size: 22, speed: 40, phase: 0.8, sway: 8, color: 0xffb3c155 },
  { left: 242, size: 14, speed: 54, phase: 2.9, sway: 6, color: 0xb3f0ff55 },
  { left: 294, size: 16, speed: 48, phase: 1.9, sway: 5, color: 0xffffff55 },
  { left: 328, size: 11, speed: 62, phase: 0.5, sway: 4, color: 0xffe06655 },
];

/**
 * Animated Coca-Cola inspired fizz & bottle card built with NitroUI Views.
 * Tap the card to shake up extra fizz.
 */
export function ColaFizzCard({ height = 220 }: ColaFizzCardProps) {
  const [extraFizz, setExtraFizz] = useState(false);

  const bottleRef = useRef<ViewRef>(null);
  const bubbleRefs = useRef<Array<ViewRef | null>>([]);
  const boostTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const extraFizzRef = useRef(false);
  extraFizzRef.current = extraFizz;

  const elapsedRef = useRef(0);

  useEffect(() => {
    return () => {
      if (boostTimerRef.current) {
        clearTimeout(boostTimerRef.current);
      }
    };
  }, []);

  const cardTap = useTapGesture((view) => {
    pulseTapFeedback(view, 0.92);
    setExtraFizz(true);
    if (boostTimerRef.current) {
      clearTimeout(boostTimerRef.current);
    }
    boostTimerRef.current = setTimeout(() => {
      setExtraFizz(false);
    }, 1500);
  });

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const multiplier = extraFizzRef.current ? 2.4 : 1;
      elapsedRef.current += dt * multiplier;
      const t = elapsedRef.current;

      // Bottle gentle bob and tilt
      if (bottleRef.current) {
        const shake = extraFizzRef.current ? Math.sin(t * 14) * 6 : 0;
        bottleRef.current.setTranslation(0, Math.sin(t * 2.2) * 6, 0);
        bottleRef.current.setRotation(Math.sin(t * 1.5) * 4 + shake);
      }

      // Rising fizzy bubbles
      const travelHeight = height + 40;
      BUBBLES.forEach((bubble, index) => {
        const node = bubbleRefs.current[index];
        if (!node) return;
        const progress =
          ((t * bubble.speed + bubble.phase * 70) % travelHeight) /
          travelHeight;
        const y = height - progress * travelHeight;
        const x = Math.sin(t * 3 + bubble.phase) * bubble.sway;
        const scale = 0.75 + Math.sin(progress * Math.PI) * 0.45;
        node.setTranslation(x, y, 0);
        node.setScale(scale, scale, 1);
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [height]);

  return (
    <View
      gestureRecognizers={cardTap}
      layout={{
        height,
        overflow: "hidden",
        justifyContent: "space-between",
        padding: 18,
      }}
      style={{
        cornerRadius: 20,
        background: {
          type: "linear-gradient",
          colors: [0xe61a23ff, 0xb8000aff, 0x6e0005ff],
          start: { x: 0, y: 0 },
          end: { x: 1, y: 1 },
        },
        boxShadow: [
          {
            offsetX: 0,
            offsetY: 8,
            blurRadius: 16,
            color: 0xb8000a55,
          },
        ],
      }}
    >
      {/* Dynamic ribbon accent */}
      <View
        isUserInteractionEnabled={false}
        layout={{
          position: "absolute",
          left: -40,
          right: -40,
          top: 96,
          height: 36,
        }}
        style={{
          cornerRadius: 18,
          background: 0xffffff22,
          rotate: -8,
        }}
      />
      <View
        isUserInteractionEnabled={false}
        layout={{
          position: "absolute",
          left: -30,
          right: -30,
          top: 112,
          height: 16,
        }}
        style={{
          cornerRadius: 8,
          background: 0xffffff33,
          rotate: -6,
        }}
      />

      {/* Rising fizzy bubbles */}
      {BUBBLES.map((bubble, index) => (
        <View
          key={index}
          ref={(el) => {
            bubbleRefs.current[index] = el;
          }}
          isUserInteractionEnabled={false}
          layout={{
            position: "absolute",
            left: bubble.left,
            top: 0,
            width: bubble.size,
            height: bubble.size,
            borderWidth: 1,
          }}
          style={{
            cornerRadius: bubble.size / 2,
            background: bubble.color,
            borderColor: 0xffffff55,
          }}
        />
      ))}

      {/* Main row: stylized bottle + copy */}
      <View
        layout={{
          flex: 1,
          flexDirection: "row",
          alignItems: "center",
          gap: 18,
        }}
      >
        {/* Stylized Cola Bottle */}
        <View
          ref={bottleRef}
          layout={{
            width: 54,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Cap */}
          <View
            layout={{ width: 18, height: 7 }}
            style={{
              cornerRadius: 3,
              background: {
                type: "linear-gradient",
                colors: [0xffe066ff, 0xe6a800ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 0 },
              },
            }}
          />
          {/* Neck */}
          <View
            layout={{ width: 16, height: 20, marginTop: 1 }}
            style={{
              cornerRadius: 4,
              background: {
                type: "linear-gradient",
                colors: [0x6e260eff, 0x2b0b03ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 0 },
              },
            }}
          />
          {/* Body */}
          <View
            layout={{
              width: 44,
              height: 82,
              marginTop: -2,
              justifyContent: "center",
              alignItems: "center",
              overflow: "hidden",
              borderWidth: 1,
            }}
            style={{
              cornerRadius: 14,
              borderColor: 0xffffff33,
              background: {
                type: "linear-gradient",
                colors: [0x4a1508ff, 0x1a0501ff],
                start: { x: 0, y: 0 },
                end: { x: 1, y: 1 },
              },
            }}
          >
            {/* Gloss highlight */}
            <View
              layout={{
                position: "absolute",
                left: 6,
                top: 8,
                bottom: 8,
                width: 5,
              }}
              style={{ cornerRadius: 3, background: 0xffffff28 }}
            />
            {/* Red label band */}
            <View
              layout={{
                width: "100%",
                paddingVertical: 5,
                alignItems: "center",
                justifyContent: "center",
              }}
              style={{ background: 0xf40009ff }}
            >
              <Text
                fontSize={10}
                fontWeight="bold"
                color={0xffffffff}
                numberOfLines={1}
                iosRenderer="core-text"
              >
                COLA
              </Text>
            </View>
          </View>
        </View>

        {/* Copy */}
        <View layout={{ flex: 1, gap: 6 }}>
          <Text
            fontSize={22}
            fontWeight="bold"
            color={0xffffffff}
            numberOfLines={1}
            iosRenderer="core-text"
          >
            Ice Cold Fizz
          </Text>
          <Text
            fontSize={13}
            color={0xffffffcc}
            numberOfLines={1}
            iosRenderer="core-text"
          >
            Fizzy bubbles & native views
          </Text>
          <View
            layout={{
              alignSelf: "flex-start",
              paddingHorizontal: 10,
              paddingVertical: 4,
              marginTop: 4,
            }}
            style={{
              cornerRadius: 999,
              background: 0xffffff28,
            }}
          >
            <Text
              fontSize={11}
              fontWeight="semibold"
              color={0xffffffff}
              numberOfLines={1}
              iosRenderer="core-text"
            >
              {extraFizz ? "Extra Fizz!" : "Tap to shake"}
            </Text>
          </View>
        </View>
      </View>

      {/* Bottom caption */}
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
          color={0xffffffaa}
          numberOfLines={1}
          iosRenderer="core-text"
        >
          Classic Red · Zero Images
        </Text>
        <Text
          fontSize={12}
          fontWeight="semibold"
          color={0xffe066ff}
          numberOfLines={1}
          iosRenderer="core-text"
        >
          7 fizzy bubbles
        </Text>
      </View>
    </View>
  );
}

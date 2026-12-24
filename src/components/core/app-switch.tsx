import { useEffect, useRef } from "react";
import {
  AnimationCurve,
  View,
  type ViewProps,
  type ViewRef,
} from "nitro-ui-renderer";

import { useAppTheme } from "../../theme";
import { useTapGesture } from "./press-gesture";

export interface AppSwitchProps {
  value: boolean;
  onValueChange: (value: boolean) => void;
  disabled?: boolean;
  layout?: ViewProps["layout"];
  style?: ViewProps["style"];
  testID?: string;
  accessibilityLabel?: string;
}

const TRACK_WIDTH = 52;
const TRACK_HEIGHT = 32;
const THUMB_SIZE = 24;
const THUMB_OFF_X = 2;
const THUMB_ON_X = 22;

export function AppSwitch({
  value,
  onValueChange,
  disabled = false,
  layout,
  style,
}: AppSwitchProps) {
  const { colors } = useAppTheme();
  const trackRef = useRef<ViewRef>(null);
  const thumbRef = useRef<ViewRef>(null);
  const isMountedRef = useRef(false);

  const tapGestures = useTapGesture(() => {
    onValueChange(!value);
  }, !disabled);

  useEffect(() => {
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (!track || !thumb) return;

    const targetTrackBg = value
      ? colors.primary
      : colors.surfaceContainerHighest;
    const targetTrackBorder = value ? colors.primary : colors.outline;
    const targetThumbBg = value ? colors.onPrimary : colors.outline;
    const targetX = value ? THUMB_ON_X : THUMB_OFF_X;
    const targetScale = value ? 1 : 16 / 24;

    if (!isMountedRef.current) {
      isMountedRef.current = true;
      track.setBackgroundColor(targetTrackBg);
      track.setBorderColor(targetTrackBorder);
      thumb.setBackgroundColor(targetThumbBg);
      thumb.setTranslation(targetX, 0, 0);
      thumb.setScale(targetScale, targetScale, 1);
      return;
    }

    const trackAnim = track.animate(0.16, AnimationCurve.EaseOut, () => {
      track.setBackgroundColor(targetTrackBg);
      track.setBorderColor(targetTrackBorder);
    });
    const thumbAnim = thumb.animate(0.16, AnimationCurve.EaseOut, () => {
      thumb.setBackgroundColor(targetThumbBg);
      thumb.setTranslation(targetX, 0, 0);
      thumb.setScale(targetScale, targetScale, 1);
    });
    trackAnim.startAnimation();
    thumbAnim.startAnimation();
  }, [value, colors]);

  return (
    <View
      ref={trackRef}
      gestureRecognizers={tapGestures}
      isUserInteractionEnabled={!disabled}
      layout={{
        width: TRACK_WIDTH,
        height: TRACK_HEIGHT,
        borderWidth: 2,
        justifyContent: "center",
        ...layout,
      }}
      style={{
        cornerRadius: 16,
        background: value ? colors.primary : colors.surfaceContainerHighest,
        borderColor: value ? colors.primary : colors.outline,
        opacity: disabled ? 0.45 : 1,
        ...style,
      }}
    >
      <View
        ref={thumbRef}
        layout={{
          width: THUMB_SIZE,
          height: THUMB_SIZE,
        }}
        style={{
          cornerRadius: THUMB_SIZE / 2,
          background: value ? colors.onPrimary : colors.outline,
          translateX: value ? THUMB_ON_X : THUMB_OFF_X,
          scale: value ? 1 : 16 / 24,
        }}
      />
    </View>
  );
}

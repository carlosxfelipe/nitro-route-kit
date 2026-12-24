import { useEffect, useRef } from "react";
import {
  type ColorValue,
  Text,
  View,
  type ViewProps,
  type ViewRef,
} from "nitro-ui-renderer";

import { useAppTheme } from "../../theme";
import { AppIcon, type AppIconName } from "./app-icon";
import { pulseTapFeedback, useTapGesture } from "./press-gesture";

export type AppButtonVariant = "filled" | "tonal" | "outlined" | "text";

export interface AppButtonProps {
  label: string;
  onPress?: () => void;
  variant?: AppButtonVariant;
  leftIcon?: AppIconName;
  rightIcon?: AppIconName;
  isDisabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  height?: number;
  borderRadius?: number;
  layout?: ViewProps["layout"];
  style?: ViewProps["style"];
  testID?: string;
  accessibilityLabel?: string;
}

export function AppButton({
  label,
  onPress,
  variant = "filled",
  leftIcon,
  rightIcon,
  isDisabled = false,
  isLoading = false,
  fullWidth = false,
  height = 48,
  borderRadius = 14,
  layout,
  style,
}: AppButtonProps) {
  const { colors } = useAppTheme();
  const blocked = isDisabled || isLoading;
  const spinnerRef = useRef<ViewRef>(null);

  const tapGestures = useTapGesture((view) => {
    pulseTapFeedback(view, 0.78);
    onPress?.();
  }, !blocked);

  useEffect(() => {
    if (!isLoading) return;
    let rafId = 0;
    let lastTime = performance.now();
    let angle = 0;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      angle = (angle + dt * 360) % 360;
      spinnerRef.current?.setRotation(angle);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isLoading]);

  const { backgroundColor, foregroundColor, borderColor } = ((): {
    backgroundColor: ColorValue | undefined;
    foregroundColor: ColorValue;
    borderColor: ColorValue | undefined;
  } => {
    if (isDisabled) {
      return {
        backgroundColor:
          variant === "filled" || variant === "tonal"
            ? colors.surfaceContainerHighest
            : undefined,
        foregroundColor: colors.onSurfaceVariant,
        borderColor: variant === "outlined" ? colors.outlineVariant : undefined,
      };
    }

    switch (variant) {
      case "filled":
        return {
          backgroundColor: colors.primary,
          foregroundColor: colors.onPrimary,
          borderColor: undefined,
        };
      case "tonal":
        return {
          backgroundColor: colors.secondaryContainer,
          foregroundColor: colors.onSecondaryContainer,
          borderColor: undefined,
        };
      case "outlined":
        return {
          backgroundColor: undefined,
          foregroundColor: colors.primary,
          borderColor: colors.outlineVariant,
        };
      case "text":
        return {
          backgroundColor: undefined,
          foregroundColor: colors.primary,
          borderColor: undefined,
        };
    }
  })();

  return (
    <View
      gestureRecognizers={tapGestures}
      isUserInteractionEnabled={!blocked}
      layout={{
        minHeight: height,
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems: "center",
        alignSelf: fullWidth ? "stretch" : "flex-start",
        borderWidth: variant === "outlined" ? 1 : 0,
        ...layout,
      }}
      style={{
        cornerRadius: borderRadius,
        background: backgroundColor,
        borderColor,
        opacity: isDisabled ? 0.5 : 1,
        ...style,
      }}
    >
      <View layout={{ justifyContent: "center", alignItems: "center" }}>
        <View
          layout={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
          }}
          style={{ opacity: isLoading ? 0 : 1 }}
        >
          {leftIcon ? (
            <AppIcon name={leftIcon} size={18} color={foregroundColor} />
          ) : null}
          <Text
            fontSize={14}
            fontWeight="semibold"
            lineHeight={20}
            color={foregroundColor}
            numberOfLines={1}
            iosRenderer="core-text"
          >
            {label}
          </Text>
          {rightIcon ? (
            <AppIcon name={rightIcon} size={18} color={foregroundColor} />
          ) : null}
        </View>
        {isLoading ? (
          <View
            ref={spinnerRef}
            layout={{
              position: "absolute",
              width: 20,
              height: 20,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <AppIcon name="progress" size={20} color={foregroundColor} />
          </View>
        ) : null}
      </View>
    </View>
  );
}

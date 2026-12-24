import { useEffect, useRef, useState } from "react";
import { ScrollView, ScrollViewContent, Text, View } from "nitro-ui-renderer";

import { AppButton } from "../components/core";
import { ColaFizzCard } from "../components/cola-fizz-card";
import { GeometricShapes } from "../components/geometric-shapes";
import { testIds } from "../constants";
import { useAppTheme } from "../theme";

function SectionTitle({ title }: { title: string }) {
  const { colors } = useAppTheme();
  return (
    <Text
      fontSize={16}
      fontWeight="semibold"
      lineHeight={24}
      color={colors.onSurface}
      numberOfLines={1}
      iosRenderer="core-text"
      layout={{ marginBottom: 12 }}
    >
      {title}
    </Text>
  );
}

export function ExploreScreen() {
  const { colors } = useAppTheme();

  const [isLoading, setIsLoading] = useState(false);

  const loadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (loadingTimerRef.current) {
        clearTimeout(loadingTimerRef.current);
      }
    };
  }, []);

  const simulateLoading = () => {
    if (isLoading) return;
    setIsLoading(true);
    loadingTimerRef.current = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <View layout={{ flex: 1 }} style={{ background: colors.surface }}>
      <ScrollView
        layout={{ flex: 1 }}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
      >
        <ScrollViewContent
          layout={{
            paddingTop: 16,
            paddingHorizontal: 16,
            paddingBottom: 28,
          }}
        >
          <SectionTitle title="AppButton Variants" />
          <View layout={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
            <AppButton
              label="Filled"
              onPress={() => {}}
              testID={testIds.explore.filledButton}
            />
            <AppButton
              label="Tonal"
              variant="tonal"
              onPress={() => {}}
              testID={testIds.explore.tonalButton}
            />
            <AppButton
              label="Outlined"
              variant="outlined"
              onPress={() => {}}
              testID={testIds.explore.outlinedButton}
            />
            <AppButton
              label="Text"
              variant="text"
              onPress={() => {}}
              testID={testIds.explore.textButton}
            />
          </View>

          <View layout={{ height: 24 }} />
          <SectionTitle title="Icons & States" />
          <View layout={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
            <AppButton
              label="Left Icon"
              leftIcon="plus"
              onPress={() => {}}
              testID={testIds.explore.leftIconButton}
            />
            <AppButton
              label="Right Icon"
              variant="outlined"
              rightIcon="arrow-right"
              onPress={() => {}}
              testID={testIds.explore.rightIconButton}
            />
            <AppButton
              label="Disabled"
              isDisabled
              onPress={() => {}}
              testID={testIds.explore.disabledButton}
            />
            <AppButton
              label="Tap to Load"
              variant="tonal"
              isLoading={isLoading}
              onPress={simulateLoading}
              testID={testIds.explore.loadingButton}
            />
          </View>

          <View layout={{ height: 12 }} />
          <AppButton
            label="Full Width Button"
            leftIcon="check-circle-outline"
            fullWidth
            onPress={() => {}}
            testID={testIds.explore.fullWidthButton}
          />

          <View layout={{ height: 24 }} />
          <SectionTitle title="Geometric Shapes" />
          <GeometricShapes />

          <View layout={{ height: 24 }} />
          <SectionTitle title="Cola Fizz" />
          <ColaFizzCard />
        </ScrollViewContent>
      </ScrollView>
    </View>
  );
}

"use client";

import {
  forwardRef,
  useContext,
  createContext,
  type ElementRef,
  type ReactNode,
} from "react";
import { View, type ViewProps } from "react-native";

const insets = { top: 0, right: 0, bottom: 0, left: 0 };
const frame = { x: 0, y: 0, width: 0, height: 0 };

const SafeAreaInsetsContext = createContext(insets);
const SafeAreaFrameContext = createContext(frame);

export const SafeAreaInsetsContextConsumer = SafeAreaInsetsContext.Consumer;
export const SafeAreaFrameContextConsumer = SafeAreaFrameContext.Consumer;

export function SafeAreaProvider({ children }: { children?: ReactNode }) {
  return children;
}

export function useSafeAreaInsets() {
  return useContext(SafeAreaInsetsContext);
}

export function useSafeAreaFrame() {
  return useContext(SafeAreaFrameContext);
}

export const SafeAreaView = forwardRef<ElementRef<typeof View>, ViewProps>(
  function SafeAreaView(props, ref) {
    return <View ref={ref} {...props} />;
  },
);

export const initialWindowMetrics = null;
export const initialWindowSafeAreaInsets = null;

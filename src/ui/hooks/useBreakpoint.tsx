import { useMemo } from "react";
import { useCustomMediaQuery } from "./useMediaQuery";

export type BreakpointName = "sm" | "md" | "lg" | "xl";

export type BreakpointMap = Record<BreakpointName, number>;

const defaultBreakpoints: BreakpointMap = {
  sm: 600,
  md: 768,
  lg: 1024,
  xl: 1280,
};

export function useBreakpoint(
  customBreakpoints?: Partial<BreakpointMap>,
): BreakpointName {
  const breakpoints = useMemo(
    () => ({ ...defaultBreakpoints, ...customBreakpoints }),
    [customBreakpoints],
  );

  const isXl = useCustomMediaQuery(`(min-width: ${breakpoints.xl}px)`);
  const isLg = useCustomMediaQuery(`(min-width: ${breakpoints.lg}px)`);
  const isMd = useCustomMediaQuery(`(min-width: ${breakpoints.md}px)`);
  const isSm = useCustomMediaQuery(`(min-width: ${breakpoints.sm}px)`);

  if (typeof window === "undefined") {
    return "md";
  }

  if (isXl) return "xl";
  if (isLg) return "lg";
  if (isMd) return "md";
  if (isSm) return "sm";
  return "sm";
}

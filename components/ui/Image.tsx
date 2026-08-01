// components/ui/Image.tsx
import React, { memo, useState, useCallback, useMemo } from "react";
import {
  View,
  Image as RNImage,
  ImageResizeMode,
  ImageSourcePropType,
  StyleProp,
  ViewStyle,
  ImageStyle,
} from "react-native";
import { SvgProps } from "react-native-svg";

// ─── Type Definitions ───────────────────────────────────────────────

type SvgComponent = React.FC<SvgProps>;

type ImageSource =
  | ImageSourcePropType
  | SvgComponent
  | string;

type ImageVariant = "local" | "network" | "svg" | "static";

interface BaseProps {
  /** Image source - can be local asset, SVG component, or URL string */
  source: ImageSource;
  /** Width of the image */
  width?: number | string;
  /** Height of the image */
  height?: number | string;
  /** NativeWind/Tailwind classes */
  className?: string;
  /** Additional styles */
  style?: StyleProp<ImageStyle>;
  /** Resize mode for raster images */
  resizeMode?: ImageResizeMode;
  /** Custom fallback component shown on error */
  fallback?: React.ReactNode;
  /** Whether to show fallback on error (default: true) */
  showFallback?: boolean;
  /** Fallback background color class */
  fallbackClassName?: string;
  /** Test identifier */
  testID?: string;
  /** Accessibility */
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: string;
  /** SVG-specific props (only used for SVG sources) */
  svgProps?: Omit<SvgProps, "width" | "height">;
  /** Called when image loads successfully */
  onLoad?: () => void;
  /** Called when image fails to load */
  onError?: (error: NativeSyntheticEvent<{ error?: string }>) => void;
}

interface WithDimensions {
  width: number | string;
  height: number | string;
}

interface WithoutDimensions {
  width?: undefined;
  height?: undefined;
}

export type ImageProps = BaseProps & (WithDimensions | WithoutDimensions);

// ─── Helper Functions ───────────────────────────────────────────────

function detectImageVariant(source: ImageSource): ImageVariant {
  if (typeof source === "function") return "svg";
  if (typeof source === "string") {
    return source.startsWith("http://") || source.startsWith("https://")
      ? "network"
      : "static";
  }
  return "local";
}

function resolveDimensions(
  width: number | string | undefined,
  height: number | string | undefined
): { resolvedWidth: number | undefined; resolvedHeight: number | undefined } {
  return {
    resolvedWidth: typeof width === "string" ? parseInt(width, 10) : width,
    resolvedHeight: typeof height === "string" ? parseInt(height, 10) : height,
  };
}

// ─── Sub-Components ─────────────────────────────────────────────────

interface FallbackViewProps {
  width: number;
  height: number;
  className?: string;
}

const FallbackView = memo<FallbackViewProps>(({ width, height, className }) => (
  <View
    className={`bg-gray-100 dark:bg-gray-800 items-center justify-center rounded-lg ${className ?? ""}`}
    style={{ width, height }}
  >
    <View className="w-1/4 h-1/4 rounded-full bg-gray-200 dark:bg-gray-700" />
  </View>
));
FallbackView.displayName = "Image.FallbackView";

// ─── SVG Renderer ───────────────────────────────────────────────────

interface SvgRendererProps {
  SvgComponent: SvgComponent;
  width: number | undefined;
  height: number | undefined;
  svgProps?: Omit<SvgProps, "width" | "height">;
  testID?: string;
  accessible?: boolean;
  accessibilityLabel?: string;
}

const SvgRenderer = memo<SvgRendererProps>(({
  SvgComponent,
  width,
  height,
  svgProps,
  testID,
  accessible,
  accessibilityLabel,
}) => (
  <SvgComponent
    width={width}
    height={height}
    testID={testID}
    accessible={accessible}
    accessibilityLabel={accessibilityLabel}
    {...svgProps}
  />
));
SvgRenderer.displayName = "Image.SvgRenderer";

// ─── Raster Image Renderer ──────────────────────────────────────────

interface RasterRendererProps {
  source: ImageSourcePropType | { uri: string };
  width: number | string | undefined;
  height: number | string | undefined;
  className?: string;
  style?: StyleProp<ImageStyle>;
  resizeMode?: ImageResizeMode;
  testID?: string;
  accessible?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: string;
  onLoad?: () => void;
  onError?: (error: NativeSyntheticEvent<{ error?: string }>) => void;
  hasError: boolean;
  showFallback: boolean;
  fallback?: React.ReactNode;
  fallbackClassName?: string;
  resolvedWidth: number | undefined;
  resolvedHeight: number | undefined;
  setHasError: (value: boolean) => void;
}

const RasterRenderer = memo<RasterRendererProps>(({
  source,
  width,
  height,
  className,
  style,
  resizeMode,
  testID,
  accessible,
  accessibilityLabel,
  accessibilityRole,
  onLoad,
  onError,
  hasError,
  showFallback,
  fallback,
  fallbackClassName,
  resolvedWidth,
  resolvedHeight,
  setHasError,
}) => {
  const handleError = useCallback(
    (error: NativeSyntheticEvent<{ error?: string }>) => {
      setHasError(true);
      onError?.(error);
    },
    [setHasError, onError]
  );

  const handleLoad = useCallback(() => {
    onLoad?.();
  }, [onLoad]);

  if (hasError && showFallback) {
    if (fallback) return <>{fallback}</>;
    return (
      <FallbackView
        width={resolvedWidth ?? 100}
        height={resolvedHeight ?? 100}
        className={fallbackClassName}
      />
    );
  }

  const imageStyle: StyleProp<ImageStyle> = [
    { width, height },
    style,
  ];

  return (
    <RNImage
      source={source as ImageSourcePropType}
      style={imageStyle}
      resizeMode={resizeMode}
      className={className}
      testID={testID}
      accessible={accessible}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole ?? "image"}
      onError={handleError}
      onLoad={handleLoad}
    />
  );
});
RasterRenderer.displayName = "Image.RasterRenderer";

// ─── Main Image Component ───────────────────────────────────────────

const Image = memo<ImageProps>(({
  source,
  width,
  height,
  className,
  style,
  resizeMode = "cover",
  fallback,
  showFallback = true,
  fallbackClassName,
  testID,
  accessible = true,
  accessibilityLabel,
  accessibilityRole,
  svgProps,
  onLoad,
  onError,
}) => {
  const [hasError, setHasError] = useState(false);

  const variant = useMemo(() => detectImageVariant(source), [source]);
  const { resolvedWidth, resolvedHeight } = useMemo(
    () => resolveDimensions(width, height),
    [width, height]
  );

  // Reset error state when source changes
  const handleSourceChange = useCallback(() => {
    setHasError(false);
  }, []);

  // Effect to reset error on source change
  useMemo(handleSourceChange, [source, handleSourceChange]);

  // SVG rendering path
  if (variant === "svg") {
    return (
      <SvgRenderer
        SvgComponent={source as SvgComponent}
        width={resolvedWidth}
        height={resolvedHeight}
        svgProps={svgProps}
        testID={testID}
        accessible={accessible}
        accessibilityLabel={accessibilityLabel}
      />
    );
  }

  // Network image path
  if (variant === "network") {
    return (
      <RasterRenderer
        source={{ uri: source as string }}
        width={width}
        height={height}
        className={className}
        style={style}
        resizeMode={resizeMode}
        testID={testID}
        accessible={accessible}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={accessibilityRole}
        onLoad={onLoad}
        onError={onError}
        hasError={hasError}
        showFallback={showFallback}
        fallback={fallback}
        fallbackClassName={fallbackClassName}
        resolvedWidth={resolvedWidth}
        resolvedHeight={resolvedHeight}
        setHasError={setHasError}
      />
    );
  }

  // Local/static image path
  return (
    <RasterRenderer
      source={source as ImageSourcePropType}
      width={width}
      height={height}
      className={className}
      style={style}
      resizeMode={resizeMode}
      testID={testID}
      accessible={accessible}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole}
      onLoad={onLoad}
      onError={onError}
      hasError={hasError}
      showFallback={showFallback}
      fallback={fallback}
      fallbackClassName={fallbackClassName}
      resolvedWidth={resolvedWidth}
      resolvedHeight={resolvedHeight}
      setHasError={setHasError}
    />
  );
});

Image.displayName = "Image";

// ─── Exports ────────────────────────────────────────────────────────

export default Image;
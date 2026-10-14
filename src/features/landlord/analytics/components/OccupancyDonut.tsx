// src/features/landlord/analytics/components/OccupancyDonut.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

// ── arc math ────────────────────────────────────────────────────
function polarToCartesian(cx: number, cy: number, r: number, deg: number) {
  const rad = ((deg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function wedgePath(
  cx: number, cy: number,
  outerR: number, innerR: number,
  startDeg: number, endDeg: number,
): string {
  // Clamp to avoid full-circle degenerate case
  const sweep = Math.min(endDeg - startDeg, 359.9);
  const large = sweep > 180 ? 1 : 0;
  const os = polarToCartesian(cx, cy, outerR, startDeg);
  const oe = polarToCartesian(cx, cy, outerR, startDeg + sweep);
  const is = polarToCartesian(cx, cy, innerR, startDeg);
  const ie = polarToCartesian(cx, cy, innerR, startDeg + sweep);
  return [
    `M ${os.x.toFixed(2)} ${os.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${large} 1 ${oe.x.toFixed(2)} ${oe.y.toFixed(2)}`,
    `L ${ie.x.toFixed(2)} ${ie.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${large} 0 ${is.x.toFixed(2)} ${is.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

import type { OccupancyBreakdown } from '../types/analytics.types';

interface Props { occupancy: OccupancyBreakdown; }

const SEGMENT_META = [
  { key: 'occupied', label: 'Occupied', color: '#22C55E' },
  { key: 'vacant',   label: 'Vacant',   color: '#F59E0B' },
  { key: 'pending',  label: 'Pending',  color: '#EF4444' },
] as const;

const CX = 50, CY = 50, OUTER_R = 46, INNER_R = 30;

export default function OccupancyDonut({ occupancy }: Props) {
  const total = occupancy.occupied + occupancy.vacant + occupancy.pending;

  // Wedges proportional to the real counts (empty state = neutral ring).
  let cursor = 0;
  const SEGMENTS = SEGMENT_META.map((meta) => {
    const value = occupancy[meta.key];
    const sweep = total ? (value / total) * 360 : 0;
    const seg = { ...meta, value, start: cursor, end: cursor + sweep };
    cursor += sweep;
    return seg;
  });

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Occupancy</Text>

      {/* Donut */}
      <View style={styles.donutWrapper}>
        <Svg width={100} height={100}>
          {total === 0 ? (
            <Path d={wedgePath(CX, CY, OUTER_R, INNER_R, 0, 360)} fill="#E5EAF2" />
          ) : (
            SEGMENTS.filter((seg) => seg.value > 0).map((seg) => (
              <Path
                key={seg.label}
                d={wedgePath(CX, CY, OUTER_R, INNER_R, seg.start, seg.end)}
                fill={seg.color}
              />
            ))
          )}
        </Svg>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {SEGMENTS.map((seg) => (
          <View key={seg.label} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: seg.color }]} />
            <Text style={styles.legendLabel}>{seg.label} ({seg.value})</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#163B73',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 32,
    elevation: 4,
    // fixed width from Figma: 134px (screen width drives this via flex)
    width: 134,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2A3A',
    lineHeight: 20,
    marginBottom: 0,
  },
  donutWrapper: {
    marginTop: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  legend: {
    gap: 4,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  legendLabel: {
    fontSize: 10,
    color: '#6B7FA3',
    lineHeight: 15,
  },
});
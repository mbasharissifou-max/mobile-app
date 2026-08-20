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

// ── segments: equal thirds (1 occupied, 1 vacant, 1 pending / 3 total) ──
const SEGMENTS = [
  { label: 'Occupied', color: '#22C55E', start:   0, end: 120 },
  { label: 'Vacant',   color: '#F59E0B', start: 120, end: 240 },
  { label: 'Pending',  color: '#EF4444', start: 240, end: 360 },
];

const CX = 50, CY = 50, OUTER_R = 46, INNER_R = 30;

export default function OccupancyDonut() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Occupancy</Text>

      {/* Donut */}
      <View style={styles.donutWrapper}>
        <Svg width={100} height={100}>
          {SEGMENTS.map((seg) => (
            <Path
              key={seg.label}
              d={wedgePath(CX, CY, OUTER_R, INNER_R, seg.start, seg.end)}
              fill={seg.color}
            />
          ))}
        </Svg>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        {SEGMENTS.map((seg) => (
          <View key={seg.label} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: seg.color }]} />
            <Text style={styles.legendLabel}>{seg.label}</Text>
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
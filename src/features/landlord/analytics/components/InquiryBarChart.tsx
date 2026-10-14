// src/features/landlord/analytics/components/InquiryBarChart.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Line, Text as SvgText } from 'react-native-svg';
import { MonthlyDataPoint } from '../types/analytics.types';

interface Props { data: MonthlyDataPoint[]; }

// ── chart constants ──────────────────────────────────────────────
// Card inner width: 207 - 32 = 175px; Figma chart surface: 162x120
const SVG_W    = 162;
const SVG_H    = 120;
const X_AXIS_H = 18;
const PLOT_TOP = 4;
const PLOT_H   = SVG_H - X_AXIS_H - PLOT_TOP;   // 98
const N        = 6;
const BAR_R    = 4;   // bar corner radius

const GRID_DASH = '3,2';

export default function InquiryBarChart({ data }: Props) {
  const maxInq = Math.max(1, ...data.map((d) => d.inquiries));

  const totalGap   = (N + 1) * 6;
  const barW       = (SVG_W - totalGap) / N;       // ~20px

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Inquiry Trend</Text>

      <View style={styles.chartWrapper}>
        <Svg width={SVG_W} height={SVG_H}>
          {/* Y grid at 50% and 100% */}
          {[0.5, 1].map((pct) => {
            const y = PLOT_TOP + PLOT_H * (1 - pct);
            return (
              <Line
                key={pct}
                x1={0} y1={y} x2={SVG_W} y2={y}
                stroke="rgba(22, 59, 115, 0.1)"
                strokeWidth={1}
                strokeDasharray={GRID_DASH}
              />
            );
          })}

          {/* Bars */}
          {data.map((d, i) => {
            const barH  = (d.inquiries / maxInq) * PLOT_H;
            const x     = 6 + i * (barW + 6);
            const y     = PLOT_TOP + PLOT_H - barH;
            return (
              <Rect
                key={`${d.month}-${i}`}
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={BAR_R}
                ry={BAR_R}
                fill="#275DAD"
              />
            );
          })}

          {/* X-axis labels */}
          {data.map((d, i) => {
            const x = 6 + i * (barW + 6) + barW / 2;
            return (
              <SvgText
                key={d.month}
                x={x}
                y={SVG_H - 2}
                fontSize={8}
                fill="#6B7FA3"
                textAnchor="middle"
                fontFamily="Inter"
              >
                {d.month}
              </SvgText>
            );
          })}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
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
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2A3A',
    lineHeight: 20,
    marginBottom: 12,
  },
  chartWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
});
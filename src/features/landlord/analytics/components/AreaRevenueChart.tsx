// src/features/landlord/analytics/components/AreaRevenueChart.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, {
  Path,
  Line,
  Circle,
  Defs,
  LinearGradient,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { MonthlyDataPoint } from '../types/analytics.types';

interface Props { data: MonthlyDataPoint[]; }

// ── chart constants ──────────────────────────────────────────────
const SVG_W      = 321;   // card inner width  (353 - 16*2)
const SVG_H      = 180;
const Y_AXIS_W   = 40;    // space for "8000" label
const X_AXIS_H   = 18;    // space for month labels
const PLOT_LEFT  = Y_AXIS_W;
const PLOT_TOP   = 4;
const PLOT_BTM   = SVG_H - X_AXIS_H;          // 162
const PLOT_W     = SVG_W - Y_AXIS_W;          // 281
const PLOT_H     = PLOT_BTM - PLOT_TOP;       // 158
const Y_MAX      = 8000;
const Y_TICKS    = [0, 2000, 4000, 6000, 8000];
const MONTHS     = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'];

const toX = (i: number) => PLOT_LEFT + (i / (MONTHS.length - 1)) * PLOT_W;
const toY = (v: number) => PLOT_TOP + PLOT_H * (1 - v / Y_MAX);

function buildLinePath(pts: { x: number; y: number }[]): string {
  return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
}

function buildAreaPath(pts: { x: number; y: number }[]): string {
  const line = buildLinePath(pts);
  const close = ` L ${pts[pts.length - 1].x.toFixed(1)} ${PLOT_BTM} L ${pts[0].x.toFixed(1)} ${PLOT_BTM} Z`;
  return line + close;
}

const GRID_DASH = '4,3';

export default function AreaRevenueChart({ data }: Props) {
  const revPts  = data.map((d, i) => ({ x: toX(i), y: toY(d.revenue) }));
  const viewPts = data.map((d, i) => ({ x: toX(i), y: toY(d.views)   }));

  return (
    <View style={styles.card}>
      {/* Header */}
      <Text style={styles.title}>Monthly Views &amp; Revenue</Text>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#275DAD' }]} />
          <Text style={styles.legendLabel}>Revenue</Text>
        </View>
        <View style={[styles.legendItem, { marginLeft: 12 }]}>
          <View style={[styles.legendDot, { backgroundColor: '#22C55E' }]} />
          <Text style={styles.legendLabel}>Views</Text>
        </View>
      </View>

      <Svg width={SVG_W} height={SVG_H}>
        <Defs>
          {/* Blue gradient fill (revenue) */}
          <LinearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="5%"  stopColor="#275DAD" stopOpacity={0.18} />
            <Stop offset="95%" stopColor="#275DAD" stopOpacity={0}    />
          </LinearGradient>
          {/* Green gradient fill (views) */}
          <LinearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="5%"  stopColor="#22C55E" stopOpacity={0.18} />
            <Stop offset="95%" stopColor="#22C55E" stopOpacity={0}    />
          </LinearGradient>
        </Defs>

        {/* ── Y-axis grid lines + labels ── */}
        {Y_TICKS.map((tick) => {
          const y = toY(tick);
          return (
            <React.Fragment key={tick}>
              <Line
                x1={PLOT_LEFT} y1={y}
                x2={SVG_W}     y2={y}
                stroke="rgba(22, 59, 115, 0.1)"
                strokeWidth={1}
                strokeDasharray={GRID_DASH}
              />
              <SvgText
                x={PLOT_LEFT - 4}
                y={y + 4}
                fontSize={9}
                fill="#6B7FA3"
                textAnchor="end"
                fontFamily="Inter"
              >
                {tick === 0 ? '0' : `${tick / 1000}k`}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* ── X-axis labels ── */}
        {MONTHS.map((m, i) => (
          <SvgText
            key={m}
            x={toX(i)}
            y={SVG_H - 3}
            fontSize={9}
            fill="#6B7FA3"
            textAnchor="middle"
            fontFamily="Inter"
          >
            {m}
          </SvgText>
        ))}

        {/* ── Revenue area fill + line ── */}
        <Path d={buildAreaPath(revPts)} fill="url(#blueGrad)" />
        <Path
          d={buildLinePath(revPts)}
          fill="none"
          stroke="#275DAD"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {revPts.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={3.5}
            fill="rgba(39, 93, 173, 0.6)" stroke="#275DAD" strokeWidth={2} />
        ))}

        {/* ── Views area fill + line ── */}
        <Path d={buildAreaPath(viewPts)} fill="url(#greenGrad)" />
        <Path
          d={buildLinePath(viewPts)}
          fill="none"
          stroke="#22C55E"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {viewPts.map((p, i) => (
          <Circle key={i} cx={p.x} cy={p.y} r={3.5}
            fill="rgba(34, 197, 94, 0.6)" stroke="#22C55E" strokeWidth={2} />
        ))}
      </Svg>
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
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A2A3A',
    lineHeight: 20,
    marginBottom: 6,
  },
  legend: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 999,
  },
  legendLabel: {
    fontSize: 10,
    color: '#6B7FA3',
  },
});
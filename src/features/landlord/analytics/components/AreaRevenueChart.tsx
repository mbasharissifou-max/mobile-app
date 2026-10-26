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

/** Rounds a max value up to a "nice" axis ceiling (e.g. 5450 -> 6000, 37 -> 40). */
function niceMax(value: number): number {
  if (value <= 0) return 4;
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

const formatTick = (v: number) =>
  v === 0 ? '0' : v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(Math.round(v));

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
  const count = Math.max(data.length, 2);
  // Revenue drives the left axis; views are scaled to their own maximum so
  // both lines stay readable even though their units differ.
  const yMax = niceMax(Math.max(0, ...data.map((d) => d.revenue)));
  const viewMax = Math.max(1, ...data.map((d) => d.views));
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => yMax * f);

  const toX = (i: number) => PLOT_LEFT + (i / (count - 1)) * PLOT_W;
  const toY = (v: number) => PLOT_TOP + PLOT_H * (1 - v / yMax);

  const revPts  = data.map((d, i) => ({ x: toX(i), y: toY(d.revenue) }));
  const viewPts = data.map((d, i) => ({ x: toX(i), y: toY((d.views / viewMax) * yMax) }));

  return (
    <View style={styles.card}>
      {/* Header */}
      <Text style={styles.title}>Monthly Views &amp; Rent Roll</Text>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#275DAD' }]} />
          <Text style={styles.legendLabel}>Rent roll</Text>
        </View>
        <View style={[styles.legendItem, { marginLeft: 12 }]}>
          <View style={[styles.legendDot, { backgroundColor: '#22C55E' }]} />
          <Text style={styles.legendLabel}>Views (scaled)</Text>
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
        {yTicks.map((tick) => {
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
                {formatTick(tick)}
              </SvgText>
            </React.Fragment>
          );
        })}

        {/* ── X-axis labels ── */}
        {data.map((d, i) => (
          <SvgText
            key={`${d.month}-${i}`}
            x={toX(i)}
            y={SVG_H - 3}
            fontSize={9}
            fill="#6B7FA3"
            textAnchor="middle"
            fontFamily="Inter"
          >
            {d.month}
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
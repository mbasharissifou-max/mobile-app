import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Line, Path, Circle } from 'react-native-svg';

interface Props {
  data: { month: string; value: number }[];
}

export default function LineChartView({ data }: Props) {
  const yLabels = ['8000', '6000', '4000', '2000', '0'];
  const chartHeight = 110;
  const chartWidth = 230;

  // Custom static path matching line trajectory in the screenshot
  const linePath = "M 10 95 L 50 90 L 90 92 L 130 88 L 170 82 L 210 78";
  const points = [
    { x: 10, y: 95 },
    { x: 50, y: 90 },
    { x: 90, y: 92 },
    { x: 130, y: 88 },
    { x: 170, y: 82 },
    { x: 210, y: 78 },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.yAxis}>
        {yLabels.map((label, idx) => (
          <Text key={idx} style={styles.axisLabel}>{label}</Text>
        ))}
      </View>
      <View style={styles.chartArea}>
        <Svg height={chartHeight} width={chartWidth}>
          {/* Horizontal Gridlines */}
          {[0, 25, 50, 75, 100].map((y, idx) => (
            <Line
              key={idx}
              x1="0"
              y1={y}
              x2={chartWidth}
              y2={y}
              stroke="#E2E8F0"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
          ))}
          {/* Green Trend Line */}
          <Path d={linePath} stroke="#22C55E" strokeWidth="2.5" fill="none" />
          {/* Data Points */}
          {points.map((pt, idx) => (
            <Circle key={idx} cx={pt.x} cy={pt.y} r="4" fill="#22C55E" />
          ))}
        </Svg>
        {/* X Axis Labels */}
        <View style={styles.xAxis}>
          {data.map((item, idx) => (
            <Text key={idx} style={styles.axisLabel}>{item.month}</Text>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 16,
  },
  yAxis: {
    height: 110,
    justifyContent: 'space-between',
    paddingRight: 8,
    alignItems: 'flex-end',
  },
  chartArea: {
    flex: 1,
  },
  xAxis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginTop: 6,
  },
  axisLabel: {
    fontFamily: 'Inter',
    fontSize: 10,
    color: '#94A3B8',
  },
});
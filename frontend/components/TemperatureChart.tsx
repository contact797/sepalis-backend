import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { CartesianChart, Line, useChartPressState } from 'victory-native';
import { Colors } from '../constants/Colors';

interface TemperatureChartProps {
  forecast: Array<{
    date: string;
    temperature_max: number;
    temperature_min: number;
  }>;
}

export default function TemperatureChart({ forecast }: TemperatureChartProps) {
  const getDayName = (dateString: string) => {
    const date = new Date(dateString);
    const days = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    return days[date.getDay()];
  };

  // Prepare data for Victory Native
  const chartData = forecast.slice(0, 7).map((day, index) => ({
    x: index,
    label: getDayName(day.date),
    tempMax: Math.round(day.temperature_max),
    tempMin: Math.round(day.temperature_min),
  }));

  // If no data, show placeholder
  if (!forecast || forecast.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Températures</Text>
        <Text style={styles.subtitle}>Prévisions 7 jours</Text>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>Aucune donnée disponible</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Températures</Text>
      <Text style={styles.subtitle}>Prévisions 7 jours</Text>
      
      {/* Legend */}
      <View style={styles.legendContainer}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#FF6347' }]} />
          <Text style={styles.legendText}>Max</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: '#64B5F6' }]} />
          <Text style={styles.legendText}>Min</Text>
        </View>
      </View>

      {/* Simple Chart Display */}
      <View style={styles.chartContainer}>
        {chartData.map((item, index) => (
          <View key={index} style={styles.dayColumn}>
            <Text style={styles.tempMax}>{item.tempMax}°</Text>
            <View style={styles.barContainer}>
              <View 
                style={[
                  styles.tempBar, 
                  { 
                    height: Math.max(20, (item.tempMax - item.tempMin) * 4),
                    backgroundColor: Colors.primary 
                  }
                ]} 
              />
            </View>
            <Text style={styles.tempMin}>{item.tempMin}°</Text>
            <Text style={styles.dayLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  legendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 20,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    paddingTop: 20,
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  tempMax: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF6347',
    marginBottom: 4,
  },
  tempMin: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#64B5F6',
    marginTop: 4,
  },
  barContainer: {
    justifyContent: 'flex-end',
    height: 100,
  },
  tempBar: {
    width: 20,
    borderRadius: 10,
    minHeight: 20,
  },
  dayLabel: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  noDataContainer: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noDataText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
});

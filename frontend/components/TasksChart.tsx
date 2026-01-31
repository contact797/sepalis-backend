import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { Colors } from '../constants/Colors';

interface TasksChartProps {
  data: {
    labels: string[];
    datasets: [{
      data: number[];
    }];
  };
}

export default function TasksChart({ data }: TasksChartProps) {
  // If no data, show placeholder
  if (!data || !data.labels || data.labels.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Tâches Complétées</Text>
        <Text style={styles.subtitle}>7 derniers jours</Text>
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>Aucune donnée disponible</Text>
        </View>
      </View>
    );
  }

  const values = data.datasets[0]?.data || [];
  const maxValue = Math.max(...values, 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tâches Complétées</Text>
      <Text style={styles.subtitle}>7 derniers jours</Text>
      
      {/* Bar Chart */}
      <View style={styles.chartContainer}>
        {data.labels.map((label, index) => {
          const value = values[index] || 0;
          const barHeight = Math.max(10, (value / maxValue) * 120);
          
          return (
            <View key={index} style={styles.barColumn}>
              <Text style={styles.valueLabel}>{value}</Text>
              <View style={styles.barWrapper}>
                <View 
                  style={[
                    styles.bar, 
                    { height: barHeight }
                  ]} 
                />
              </View>
              <Text style={styles.dayLabel}>{label}</Text>
            </View>
          );
        })}
      </View>

      {/* Summary */}
      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Total: {values.reduce((a, b) => a + b, 0)} tâches
        </Text>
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
  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 180,
    paddingTop: 20,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  valueLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: 4,
  },
  barWrapper: {
    justifyContent: 'flex-end',
    height: 120,
  },
  bar: {
    width: 24,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    minHeight: 10,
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
  summaryContainer: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});

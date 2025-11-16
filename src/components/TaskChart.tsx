import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { colors } from '../utils/colors';
import { TaskStats } from '../types/Task';

interface TaskChartProps {
  stats: TaskStats;
}

export const TaskChart: React.FC<TaskChartProps> = ({ stats }) => {
  const chartData = [
    {
      name: 'Concluídas',
      count: stats.completed,
      color: colors.status.COMPLETED,
      legendFontColor: colors.text,
      legendFontSize: 14,
    },
    {
      name: 'Em Andamento',
      count: stats.inProgress,
      color: colors.status.IN_PROGRESS,
      legendFontColor: colors.text,
      legendFontSize: 14,
    },
    {
      name: 'A Fazer',
      count: stats.todo,
      color: colors.status.TODO,
      legendFontColor: colors.text,
      legendFontSize: 14,
    },
  ];

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Distribuição de Tarefas</Text>
      
      {stats.total > 0 ? (
        <>
          <PieChart
            data={chartData}
            width={screenWidth - 32}
            height={220}
            chartConfig={{
              color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
            }}
            accessor="count"
            backgroundColor="transparent"
            paddingLeft="15"
            absolute
          />
          
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.total}</Text>
              <Text style={styles.statLabel}>Total</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.success }]}>
                {stats.completionRate.toFixed(0)}%
              </Text>
              <Text style={styles.statLabel}>Concluídas</Text>
            </View>
          </View>
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Nenhuma tarefa cadastrada ainda.
          </Text>
          <Text style={styles.emptySubtext}>
            Adicione sua primeira tarefa para começar!
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
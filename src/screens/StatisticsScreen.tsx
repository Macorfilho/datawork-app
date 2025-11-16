import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Task, TaskStatus, TaskStats } from '../types/Task';
import { storageService } from '../services/storageService';
import { TaskChart } from '../components/TaskChart';
import { colors } from '../utils/colors';

export const StatisticsScreen: React.FC = () => {
  const [stats, setStats] = useState<TaskStats>({
    total: 0,
    completed: 0,
    inProgress: 0,
    todo: 0,
    completionRate: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [recentlyCompleted, setRecentlyCompleted] = useState<Task[]>([]);

  const calculateStats = async () => {
    try {
      const tasks = await storageService.loadTasks();
      
      const completed = tasks.filter(t => t.status === TaskStatus.COMPLETED).length;
      const inProgress = tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length;
      const todo = tasks.filter(t => t.status === TaskStatus.TODO).length;
      const total = tasks.length;
      const completionRate = total > 0 ? (completed / total) * 100 : 0;

      setStats({
        total,
        completed,
        inProgress,
        todo,
        completionRate,
      });

      // Get recently completed tasks (last 5)
      const completedTasks = tasks
        .filter(t => t.status === TaskStatus.COMPLETED && t.completedAt)
        .sort((a, b) => 
          new Date(b.completedAt!).getTime() - new Date(a.completedAt!).getTime()
        )
        .slice(0, 5);
      
      setRecentlyCompleted(completedTasks);
    } catch (error) {
      console.error('Erro ao calcular estatísticas:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      calculateStats();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await calculateStats();
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <TaskChart stats={stats} />

      {recentlyCompleted.length > 0 && (
        <View style={styles.recentSection}>
          <Text style={styles.sectionTitle}>Concluídas Recentemente</Text>
          {recentlyCompleted.map(task => (
            <View key={task.id} style={styles.recentTask}>
              <View style={styles.checkmark}>
                <Text style={styles.checkmarkText}>✓</Text>
              </View>
              <View style={styles.taskInfo}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskDate}>
                  {task.completedAt && 
                    new Date(task.completedAt).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  }
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>💡 Dicas de Produtividade</Text>
        <Text style={styles.infoText}>
          • Toque em uma tarefa para avançar seu status{'\n'}
          • Mantenha pressionado para ver mais opções{'\n'}
          • Use os filtros para organizar suas tarefas{'\n'}
          • Defina prioridades para melhor gestão
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingVertical: 16,
  },
  recentSection: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 16,
  },
  recentTask: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  checkmark: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkmarkText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  taskDate: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  infoCard: {
    backgroundColor: colors.primary + '10',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
  },
});
// src/components/TaskItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../constants/theme';

export default function TaskItem({ id, value, onDelete }) {
  return (
    <View style={styles.container}>
      <View style={styles.dot} />
      <Text style={styles.text} numberOfLines={2}>{value}</Text>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(id)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteIcon}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: theme.colors.primary,
    marginRight: theme.spacing.sm,
    flexShrink: 0,
  },
  text: {
    flex: 1,
    fontSize: 16,
    color: theme.colors.text,
    fontWeight: '500',
    marginRight: theme.spacing.sm,
  },
  deleteButton: {
    backgroundColor: theme.colors.dangerLight,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.sm,
  },
  deleteIcon: {
    fontSize: 18,
  },
});

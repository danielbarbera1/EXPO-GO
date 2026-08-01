/**
 * TODO App - Nivel Profesional (Arquitectura & UX)
 *
 * CONCEPTOS APLICADOS:
 * 1. useCallback: Memoización de funciones para evitar re-renderizados innecesarios.
 * 2. Arquitectura de Temas: Constantes centralizadas para mantener la identidad visual.
 * 3. Modales de Confirmación: Flujo de seguridad antes de borrar.
 * 4. Adaptabilidad de Plataforma: Lógica específica para Web y Móvil.
 */

import React, { useState, useCallback } from 'react';
import {
  StyleSheet,
  FlatList,
  Platform,
  Keyboard,
  ScrollView,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Componentes organizados en la carpeta /components de la raíz del proyecto
import Header from '@/components/Header';
import TaskItem from '@/components/TaskItem';
import Footer from '@/components/Footer';
import EmptyState from '@/components/EmptyState';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import TaskModal from '@/components/TaskModal';

// Sistema de diseño centralizado
import { theme } from '@/constants/theme';

export default function HomeScreen() {
  // Estado de la lista principal
  const [taskList, setTaskList] = useState([]);
  // Visibilidad del modal de creación
  const [addModalVisible, setAddModalVisible] = useState(false);

  /**
   * ESTADO DE ELIMINACIÓN
   * Agrupamos la información del modal de borrado en un solo objeto de estado.
   */
  const [deleteModal, setDeleteModal] = useState({
    visible: false,
    taskId: '',
    taskName: '',
  });

  /**
   * OPTIMIZACIÓN: useCallback
   * Las referencias de estas funciones no cambian entre renderizados,
   * evitando re-renderizados innecesarios en componentes hijos.
   */
  const handleAddTask = useCallback((taskTitle) => {
    setTaskList((current) => [
      ...current,
      { id: Date.now().toString(), value: taskTitle },
    ]);
  }, []);

  // Abrir modal de confirmación antes de borrar
  const handleDeleteRequest = useCallback((id, name) => {
    setDeleteModal({ visible: true, taskId: id, taskName: name });
  }, []);

  // Borrado definitivo tras confirmar
  const handleConfirmDelete = useCallback(() => {
    setTaskList((current) =>
      current.filter((t) => t.id !== deleteModal.taskId)
    );
    setDeleteModal((prev) => ({ ...prev, visible: false }));
  }, [deleteModal.taskId]);

  /**
   * Cierre del modal de creación
   * En Web limpiamos el foco; en Móvil ocultamos el teclado.
   */
  const closeAddModal = () => {
    setAddModalVisible(false);
    if (Platform.OS === 'web') {
      setTimeout(() => {
        const activeElement = document.activeElement;
        activeElement?.blur?.();
      }, 50);
    } else {
      Keyboard.dismiss();
    }
  };

  // Función de renderizado para FlatList
  const renderTask = ({ item }) => (
    <TaskItem
      id={item.id}
      value={item.value}
      onDelete={(id) => handleDeleteRequest(id, item.value)}
    />
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        {/* HEADER: muestra el título y dispara la acción de añadir */}
        <Header
          taskCount={taskList.length}
          onAddPress={() => setAddModalVisible(true)}
          title="Mis Tareas"
        />

        {/**
         * RENDERIZADO CONDICIONAL POR PLATAFORMA
         * Web → ScrollView + map (mejor fluidez en navegadores)
         * Móvil → FlatList (mejor gestión de memoria)
         */}
        {Platform.OS === 'web' ? (
          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          >
            {taskList.length === 0 ? (
              <EmptyState />
            ) : (
              taskList.map((item) => (
                <TaskItem
                  key={item.id}
                  id={item.id}
                  value={item.value}
                  onDelete={(id) => handleDeleteRequest(id, item.value)}
                />
              ))
            )}
          </ScrollView>
        ) : (
          <FlatList
            data={taskList}
            renderItem={renderTask}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={EmptyState}
            showsVerticalScrollIndicator={false}
          />
        )}

        {/* PIE DE PÁGINA */}
        <Footer version="v3.b" subtitle="Architecture & Themes" />

        {/* MODAL DE CREACIÓN */}
        <TaskModal
          visible={addModalVisible}
          onClose={closeAddModal}
          onAdd={handleAddTask}
        />

        {/* MODAL DE CONFIRMACIÓN DE BORRADO */}
        <DeleteConfirmModal
          visible={deleteModal.visible}
          taskName={deleteModal.taskName}
          onCancel={() => setDeleteModal((prev) => ({ ...prev, visible: false }))}
          onConfirm={handleConfirmDelete}
        />

        <StatusBar style="light" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 20,
    flexGrow: 1,
  },
});
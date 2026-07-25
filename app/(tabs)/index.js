/**
 * EJERCICIO 08: TODO App - Transición (Modales y UX)
 * 
 * Este ejercicio sirve como puente entre la modularización básica (07) 
 * y la arquitectura profesional (08b).
 * 
 * CONCEPTOS CLAVE INTRODUCIDOS:
 * 1. Componente Modal: Aprendemos a ocultar la interfaz de entrada tras un botón
 *    para limpiar la pantalla principal.
 * 2. Estado de Visibilidad: Controlamos cuándo se muestra u oculta el modal (true/false).
 * 3. Empty State: Manejamos visualmente el caso en que la lista está vacía.
 * 4. Integración de Temas: Uso de un objeto centralizado de colores (theme).
 */

import React, { useState } from 'react';
import { 
  StyleSheet, 
  FlatList, 
  View 
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

// Importación de componentes especializados
import Header from './src/components/Header';
import TaskItem from './src/components/TaskItem';
import Footer from './src/components/Footer';
import EmptyState from './src/components/EmptyState';
import TaskModal from './src/components/TaskModal';

// Constantes de estilo centralizadas
import { theme } from './src/constants/theme';

// Definición de la estructura de datos para una Tarea (JS: sin tipos)

export default function App() {
  /**
   * 1. ESTADO DE LA LISTA
   * Mantiene el arreglo de tareas que se muestran en el FlatList.
   */
  const [taskList, setTaskList] = useState([]);

  /**
   * 2. ESTADO DEL MODAL
   * Un booleano que determina si el TaskModal está abierto o cerrado.
   */
  const [isModalVisible, setIsModalVisible] = useState(false);

  /**
   * 3. FUNCIÓN PARA AGREGAR TAREA
   * Esta función se pasa al TaskModal. Cuando el usuario confirma una nueva tarea,
   * el modal llama a esta función con el texto ingresado.
   */
  const handleAddTask = (taskTitle) => {
    const newTask = {
      id: Date.now().toString(),
      value: taskTitle,
    };
    // Actualizamos la lista y cerramos el modal automáticamente
    setTaskList((current) => [...current, newTask]);
    setIsModalVisible(false);
  };

  /**
   * 4. FUNCIÓN PARA ELIMINAR TAREA
   * Se pasa a cada TaskItem. Al presionar el icono de la papelera,
   * se filtra la lista para remover el ID correspondiente.
   */
  const handleDeleteTask = (id) => {
    setTaskList((current) => current.filter((task) => task.id !== id));
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        
        {/* ENCABEZADO: Muestra el conteo y recibe la acción para abrir el modal */}
        <Header
          taskCount={taskList.length}
          onAddPress={() => setIsModalVisible(true)}
          title="Mis Tareas"
        />

        {/* LISTA O ESTADO VACÍO: Renderizado condicional basado en la longitud de la lista */}
        <View style={styles.listContainer}>
          {taskList.length === 0 ? (
            <EmptyState />
          ) : (
            <FlatList
              data={taskList}
              renderItem={({ item }) => (
                <TaskItem
                  id={item.id}
                  value={item.value}
                  onDelete={handleDeleteTask}
                />
              )}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        {/* PIE DE PÁGINA: Identificador de versión para el estudiante */}
        <Footer version="v0.8" subtitle="Fase de Transición: Modales" />

        {/* MODAL: Componente que encapsula el TextInput. Solo se muestra si isModalVisible es true */}
        <TaskModal
          visible={isModalVisible}
          onClose={() => setIsModalVisible(false)}
          onAdd={handleAddTask}
        />

        <StatusBar style="light" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// Estilos utilizando el sistema de temas para consistencia visual
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
});

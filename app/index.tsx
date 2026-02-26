import { useState } from 'react';
import { FlatList, LayoutAnimation, Platform, SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import TaskInput from '../components/TaskInput';
import TaskItem from '../components/TaskItem';
import { Task } from '../types/Task';

export default function Index() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<'Todas' | 'Pendentes' | 'Concluídas'>('Todas');

    const addTask = (title: string, category: Task['category']) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.spring); // Desafio 7.4
        const newTask: Task = { id: Date.now().toString(), title, completed: false, category };
        setTasks([...tasks, newTask]);
    };

    const toggleTask = (id: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id: string) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setTasks(tasks.filter(t => t.id !== id));
    };

    const editTask = (id: string, newTitle: string) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, title: newTitle } : t));
    };

    // Desafio 7.2: Lógica de Filtro
    const filteredTasks = tasks.filter(t => {
        if (filter === 'Concluídas') return t.completed;
        if (filter === 'Pendentes') return !t.completed;
        return true;
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <Text style={styles.header}>Minhas Tarefas</Text>

                <TaskInput onAddTask={addTask} />

                <View style={styles.filterRow}>
                    {(['Todas', 'Pendentes', 'Concluídas'] as const).map(f => (
                        <Text key={f} onPress={() => setFilter(f)} style={[styles.filterText, filter === f && styles.filterActive]}>{f}</Text>
                    ))}
                </View>

                <FlatList
                    data={filteredTasks}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TaskItem task={item} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
                    )}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f4f4f4',
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0  // Resolve o layout colado no topo
    },

    container: { 
    flex: 1, 
    padding: 20 },

    header: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 20 },

    filterRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-around', 
    marginBottom: 20 },

    filterText: { 
    color: '#999', 
    fontSize: 14 },

    filterActive: { 
    color: '#007AFF', 
    fontWeight: 'bold', 
    textDecorationLine: 'underline' }
});
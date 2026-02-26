import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Task } from '../types/Task';

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (id: string, newTitle: string) => void; // Desafio 7.1
};

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(task.title);

    const categoryColors = { Pessoal: '#8255ffff', Trabalho: '#bb55ffff', Estudos: '#cc55ffff' };

    return (
        <View style={[styles.container, { borderLeftColor: categoryColors[task.category], borderLeftWidth: 5 }]}>
            <TouchableOpacity style={styles.content} onPress={() => onToggle(task.id)}>
                <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]} />

                {isEditing ? (
                    <TextInput
                        style={styles.inputEdit}
                        value={editValue}
                        onChangeText={setEditValue}
                        autoFocus
                        onBlur={() => { onEdit(task.id, editValue); setIsEditing(false); }}
                    />
                ) : (
                    <Text style={[styles.title, task.completed && styles.titleCompleted]}>{task.title}</Text>
                )}
            </TouchableOpacity>

            <View style={styles.actions}>
                <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
                    <Text>{isEditing ? '💾' : '✏️'}</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDelete(task.id)}>
                    <Text>🗑️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#fff', 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 8, 
    elevation: 2 },

    content: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center' },

    checkbox: { 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    borderWidth: 2, 
    borderColor: '#b700ffff', 
    marginRight: 12 },

    checkboxCompleted: { 
    backgroundColor: '#b700ffff' },

    title: 
    { fontSize: 16, 
    color: '#333', 
    flex: 1 },

    titleCompleted: { 
    textDecorationLine: 'line-through', 
    color: '#999' },

    inputEdit: { 
    flex: 1, 
    borderBottomWidth: 1, 
    borderColor: '#b700ffff', 
    fontSize: 16 },
    actions: { flexDirection: 'row', gap: 10 }
});









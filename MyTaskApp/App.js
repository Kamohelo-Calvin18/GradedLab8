import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { useState } from 'react';

// instructions to run project:
// npm install -g expo-cli
// cd MyApp
// npm install
// npx expo start

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');

  const addTasks = () => {
    if (text.trim() === "") return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: text, completed: false }
    ]);
    setText("");
  };

  const deleteTasks = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleTasks = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const renderTasks = ({ item }) => (
    <View style={styles.taskItem}>
      <TouchableOpacity onPress={() => toggleTasks(item.id)}>
        <Text style={styles.checkbox}>{item.completed ? "✅" : "⬜"}</Text>
      </TouchableOpacity>

      <Text
        onPress={() => toggleTasks(item.id)}
        style={[styles.taskText, item.completed && styles.taskTextDone]}
      >
        {item.text}
      </Text>

      <TouchableOpacity onPress={() => deleteTasks(item.id)}>
        <Text style={styles.deleteButton}>❌</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>

      <View style={styles.titleBar}>
        <Text style={styles.title}>Task List</Text>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter a new task"
          placeholderTextColor="#555"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity
          style={styles.addButton}
          onPress={addTasks}
          activeOpacity={0.7}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTasks}
        contentContainerStyle={styles.taskList}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f8ff',
    padding: 20,
  },
  titleBar: {
    backgroundColor: '#87CEFA',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#00BFFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    marginBottom: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  input: {
    flex: 1,
    borderColor: '#87CEFA',
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  addButton: {
    marginLeft: 8,
    backgroundColor: '#d3d3d3',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderRadius: 5,
  },
  addButtonText: {
    fontWeight: 'bold',
    color: '#333',
  },
  taskList: {
    marginTop: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e6f2ff',
    padding: 10,
    marginBottom: 8,
    borderRadius: 5,
  },
  checkbox: {
    marginRight: 10,
    fontSize: 18,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  taskTextDone: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  deleteButton: {
    fontSize: 18,
    color: 'red',
    marginLeft: 10,
  },
});

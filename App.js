import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>To Do List</Text>
      <TextInputExample />
      <StatusBar style="auto" />
    </View>
  );
}

const TextInputExample = () => {
  const [text, setText] = React.useState('');
  const [tasks, setTasks] = React.useState([]);
  const [editingIndex, setEditingIndex] = React.useState(null);
  const [editText, setEditText] = React.useState('');
  const [searchText, setSearchText] = React.useState('');
  const [filteredTasks, setFilteredTasks] = React.useState([]);
  const [isSearching, setIsSearching] = React.useState(false);

  const addTask = () => {
    if (text.trim() !== '') {
      setTasks([...tasks, text.trim()]);
      setText('');
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setEditingIndex(null);
      setEditText('');
    }
  };

  const startEditTask = (index) => {
    setEditingIndex(index);
    setEditText(tasks[index]);
  };

  const saveEditTask = () => {
    if (editText.trim() === '') return;
    const updatedTasks = [...tasks];
    updatedTasks[editingIndex] = editText.trim();
    setTasks(updatedTasks);
    setEditingIndex(null);
    setEditText('');
  };

  const handleSearch = () => {
    if (searchText.trim() !== '') {
      const results = tasks.filter((task) =>
        task.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredTasks(results);
      setIsSearching(true);
    }
  };

  const resetSearch = () => {
    setIsSearching(false);
    setFilteredTasks([]);
    setSearchText('');
  };

  return (
    <View>
      {/* Add Task Section */}
      <TextInput
        style={styles.input}
        onChangeText={setText}
        value={text}
        placeholder="Add New Task"
        keyboardType="default"
      />

      <TouchableOpacity style={styles.button} onPress={addTask}>
        <Text style={styles.buttonText}>Enter Your Task</Text>
      </TouchableOpacity>

      {/* Main Task List */}
      <FlatList
        data={tasks}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.taskRow}>
            {editingIndex === index ? (
              <>
                <TextInput
                  style={[styles.input, { flex: 1, marginRight: 8 }]}
                  value={editText}
                  onChangeText={setEditText}
                  autoFocus
                />
                <TouchableOpacity style={styles.saveButton} onPress={saveEditTask}>
                  <Text style={styles.buttonText}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => {
                    setEditingIndex(null);
                    setEditText('');
                  }}
                >
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <Text style={styles.task}>{item}</Text>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => startEditTask(index)}
                >
                  <Ionicons name="pencil-outline" size={20} color="white" />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteIconButton}
                  onPress={() => deleteTask(index)}
                >
                  <Ionicons name="trash-outline" size={20} color="white" />
                </TouchableOpacity>
              </>
            )}
          </View>
        )}
      />

      {/* Search Section */}
      <View style={styles.searchRow}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 8 }]}
          onChangeText={setSearchText}
          value={searchText}
          placeholder="Search Task"
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Ionicons name="search-outline" size={20} color="white" />
        </TouchableOpacity>
      </View>

      {/* Display Search Results */}
      {isSearching && filteredTasks.length > 0 && (
        <View style={{ marginTop: 15 }}>
          <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Search Results:</Text>
          {filteredTasks.map((task, index) => (
            <Text key={index} style={styles.task}>
              • {task}
            </Text>
          ))}
          <TouchableOpacity style={[styles.button, { marginTop: 10 }]} onPress={resetSearch}>
            <Text style={styles.buttonText}>Clear Search</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 40,
    marginVertical: 10,
    borderWidth: 1,
    padding: 10,
    width: 250,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
    width: 150,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  task: {
    flex: 1,
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
    paddingHorizontal: 5,
  },
  iconButton: {
    backgroundColor: '#007bff',
    padding: 8,
    borderRadius: 5,
    marginRight: 8,
  },
  deleteIconButton: {
    backgroundColor: '#d9534f',
    padding: 8,
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: '#5cb85c',
    padding: 8,
    borderRadius: 5,
    marginRight: 8,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
    padding: 8,
    borderRadius: 5,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  searchButton: {
    backgroundColor: '#007bff',
    padding: 8,
    borderRadius: 5,
  },
});

import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
} from "react-native";

import { ref, push, onValue, update, remove } from "firebase/database";
import { auth, db } from "../../firebaseConfig";

export default function NotesScreen() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  // 🔹 FETCH NOTES
  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;

    const notesRef = ref(db, "notes/" + user.uid);

    const unsubscribe = onValue(notesRef, (snapshot) => {
      const data = snapshot.val();

      if (data) {
        const notesArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        setNotes(notesArray.reverse());
      } else {
        setNotes([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // 🔹 SAVE OR UPDATE NOTE
  const handleSave = async () => {
    if (!note.trim()) {
      Alert.alert("Error", "Please write something");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      Alert.alert("Error", "User not logged in");
      return;
    }

    try {
      if (editId) {
        // UPDATE NOTE
        await update(ref(db, `notes/${user.uid}/${editId}`), {
          text: note,
        });

        Alert.alert("Updated successfully!");
        setEditId(null);
      } else {
        // ADD NOTE
        await push(ref(db, "notes/" + user.uid), {
          text: note,
          createdAt: new Date().toISOString(),
        });

        Alert.alert("Note saved!");
      }

      setNote("");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  // 🔹 EDIT NOTE
  const handleEdit = (item) => {
    setNote(item.text);
    setEditId(item.id);
  };

  // 🔹 DELETE NOTE
  const handleDelete = async (id) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await remove(ref(db, `notes/${user.uid}/${id}`));
      Alert.alert("Deleted successfully!");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 My Notes</Text>

      <TextInput
        style={styles.input}
        placeholder="Write your note here..."
        placeholderTextColor="#888"
        multiline
        value={note}
        onChangeText={setNote}
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>
          {editId ? "Update Note" : "Save Note"}
        </Text>
      </TouchableOpacity>

      {/* NOTES LIST */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteCard}>
            <Text style={styles.noteText}>{item.text}</Text>

            <View style={styles.actionRow}>
              <TouchableOpacity onPress={() => handleEdit(item)}>
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#18345D",
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 28,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#E5D9C8",
    borderRadius: 15,
    padding: 15,
    height: 120,
    textAlignVertical: "top",
    fontSize: 16,
  },

  button: {
    backgroundColor: "#D2B48C",
    padding: 15,
    borderRadius: 20,
    marginTop: 15,
    alignItems: "center",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },

  noteCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  noteText: {
    fontSize: 16,
    marginBottom: 10,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  editText: {
    color: "blue",
    fontWeight: "bold",
  },

  deleteText: {
    color: "red",
    fontWeight: "bold",
  },
});
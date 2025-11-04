
import React, { useContext, useEffect, useState } from "react";
import { View, TextInput, Text, TouchableOpacity, ActivityIndicator, Alert, Keyboard, LayoutAnimation, Platform, UIManager } from "react-native";
import { ThemeContext } from "../../App";
import convex from "../convex/convexClient";
import TodoList from "../components/TodoList";
import Icon from "react-native-vector-icons/Ionicons";

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export default function Home() {
  const { theme, toggle } = useContext(ThemeContext);
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState<any[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all"|"active"|"completed">("all");

  useEffect(() => {
    const unsub = convex.subscribe((data:any[]) => {
      setTodos(data);
      setLoading(false);
    });
    return () => {
      if (unsub) unsub();
    };
  }, []);

  const onCreate = async (title:string) => {
    if (!title.trim()) return Alert.alert("Validation","Please enter a title");
    try {
      convex.createTodo({ title, description: "", dueDate: null, completed:false });
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      Keyboard.dismiss();
    } catch (e) {
      Alert.alert("Error","Failed to create todo");
    }
  };

  const filtered = todos.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return !!t.completed;
    return true;
  }).filter(t => t.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <View className="flex-1 items-center">
      <View className="w-full h-56 bg-gradient-to-b from-[#6d28d9] to-[#ec4899] justify-end items-center">
        <Text accessibilityRole="header" className="text-4xl text-white tracking-widest font-bold mt-6">TODO</Text>
      </View>

      <View className="absolute top-20 w-11/12">
        <View className={theme === "dark" ? "bg-[#16161b] rounded-lg p-4 shadow-lg" : "bg-white rounded-lg p-4 shadow-lg"}>
          <TextInput
            placeholder="Create a new todo..."
            placeholderTextColor={theme === "dark" ? "#9ca3af" : "#9ca3af"}
            onSubmitEditing={(e) => onCreate(e.nativeEvent.text)}
            returnKeyType="done"
            accessibilityLabel="Create todo input"
            className={theme === "dark" ? "text-white" : "text-black"}
          />
        </View>
      </View>

      <View className="mt-8 w-11/12">
        <View className={theme === "dark" ? "bg-[#121217] rounded-lg overflow-hidden shadow-lg" : "bg-white rounded-lg overflow-hidden shadow-lg"}>
          <View className="p-2 flex-row items-center justify-between">
            <TextInput
              placeholder="Search todos..."
              value={query}
              onChangeText={setQuery}
              placeholderTextColor={theme === "dark" ? "#9ca3af" : "#6b7280"}
              accessibilityLabel="Search todos"
              className={theme === "dark" ? "text-white flex-1" : "text-black flex-1"}
            />
            <TouchableOpacity onPress={toggle} accessibilityLabel="Toggle theme" className="px-3">
              <Icon name={theme === "dark" ? 'sunny' : 'moon'} size={22} color={theme === "dark" ? '#fff' : '#111'} />
            </TouchableOpacity>
          </View>

          {loading ? (
            <View className="p-4 items-center"><ActivityIndicator /></View>
          ) : filtered.length === 0 ? (
            <View className="p-6 items-center">
              <Text className={theme === "dark" ? "text-gray-400" : "text-gray-500"}>No todos found</Text>
            </View>
          ) : (
            <TodoList todos={filtered} />
          )}

          <View className="p-3 flex-row justify-between items-center">
            <Text className={theme === "dark" ? "text-gray-400" : "text-gray-600"}>{todos.length} items</Text>
            <View className="flex-row space-x-3">
              <TouchableOpacity onPress={() => setFilter("all")} accessibilityLabel="Show all">
                <Text className={filter==="all" ? "text-blue-400" : theme==="dark" ? "text-gray-400" : "text-gray-600"}>All</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setFilter("active")}>
                <Text className={filter==="active" ? "text-blue-400" : theme==="dark" ? "text-gray-400" : "text-gray-600"}>Active</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setFilter("completed")}>
                <Text className={filter==="completed" ? "text-blue-400" : theme==="dark" ? "text-gray-400" : "text-gray-600"}>Completed</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>
      </View>
    </View>
  );
}


import React from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import convex from "../convex/convexClient";
import Icon from "react-native-vector-icons/Ionicons";

export default function TodoCard({ todo, onLongPress, active }: any) {
  const toggle = () => {
    convex.updateTodo(todo.id, { completed: !todo.completed });
  };

  const del = () => {
    Alert.alert("Delete", "Delete this todo?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => convex.deleteTodo(todo.id) }
    ]);
  };

  return (
    <TouchableOpacity onLongPress={onLongPress} className="p-4 border-b border-[#23232b]" accessibilityLabel={`Todo ${todo.title}`}>
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center space-x-3">
          <TouchableOpacity onPress={toggle} accessibilityLabel="Toggle complete">
            <View className={todo.completed ? "w-8 h-8 rounded-full bg-gradient-to-br from-[#60a5fa] to-[#a78bfa] items-center justify-center" : "w-8 h-8 rounded-full border border-gray-500"} >
              {todo.completed ? <Icon name="checkmark" size={18} color="#fff" /> : null}
            </View>
          </TouchableOpacity>
          <View style={{maxWidth: 240}}>
            <Text className={todo.completed ? "text-gray-400 line-through" : "text-white"} numberOfLines={1}>{todo.title}</Text>
            {todo.description ? <Text className="text-gray-400 text-sm">{todo.description}</Text> : null}
          </View>
        </View>
        <View className="flex-row items-center space-x-3">
          <TouchableOpacity onPress={del} accessibilityLabel="Delete todo">
            <Icon name="trash" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

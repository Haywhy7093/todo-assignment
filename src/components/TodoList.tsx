
import React from "react";
import { View } from "react-native";
import DraggableFlatList from "react-native-draggable-flatlist";
import TodoCard from "./TodoCard";

export default function TodoList({ todos }: { todos: any[] }) {

  return (
    <View>
      <DraggableFlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item, drag, isActive }: any) => (
          <TodoCard todo={item} onLongPress={drag} active={isActive} />
        )}
        onDragEnd={({ data }: any) => {
          // Persist order in Convex in a full implementation
        }}
      />
    </View>
  );
}


/**
 * Convex client wrapper.
 * Replace the CONVEX_URL with your project's URL or use environment variables.
 * If Convex isn't configured, the file exports a mock provider that stores data locally
 * and simulates real-time updates using simple callbacks.
 */

import { ConvexClient } from "convex/browser"; // browser client works in RN with fetch available
// NOTE: if running into issues on native, use web support or Convex Node client via a tiny proxy.

const CONVEX_URL = process.env.CONVEX_URL || "";

export let convex: any = null;

if (CONVEX_URL) {
  convex = new ConvexClient(CONVEX_URL);
} else {
  // Simple local mock
  const listeners: ((todos: any[]) => void)[] = [];
  let todos = [
    { id: "1", title: "Complete online JavaScript course", description: "", dueDate: null, completed: true },
    { id: "2", title: "Jog around the park 3x", description: "", dueDate: null, completed: false },
  ];

  convex = {
    subscribe: (cb: any) => {
      listeners.push(cb);
      cb(todos);
      return () => {
        const idx = listeners.indexOf(cb);
        if (idx >= 0) listeners.splice(idx,1);
      };
    },
    createTodo: (payload: any) => {
      const item = { ...payload, id: String(Date.now()) };
      todos = [item, ...todos];
      listeners.forEach((l) => l(todos));
      return item;
    },
    updateTodo: (id: string, patch: any) => {
      todos = todos.map((t:any) => t.id === id ? {...t, ...patch} : t);
      listeners.forEach((l) => l(todos));
    },
    deleteTodo: (id: string) => {
      todos = todos.filter((t:any) => t.id !== id);
      listeners.forEach((l) => l(todos));
    }
  };
}

export default convex;

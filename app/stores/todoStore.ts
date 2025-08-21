
import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'

interface Todo {
  id: string
  label: string
  done: boolean
  createdAt: Date
}

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todoItems: [
      { id: 'todo-' + nanoid(), label: 'Make a coffee', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Buy a milk', done: false, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Learn Nuxt', done: true, createdAt: new Date() },
      { id: 'todo-' + nanoid(), label: 'Learn Pinia', done: true, createdAt: new Date() }
    ] as Todo[]
  }),
  actions: {
    addTodoItem(label: string) {
      this.todoItems.push({ id: 'todo-' + nanoid(), label, done: false, createdAt: new Date() })
    },
    updateTodoStatus(id: string, done: boolean) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.done = done
      }
    },
    editTodoItem(id: string, newLabel: string) {
      const todo = this.getTodoById(id)
      if (todo) {
        todo.label = newLabel
      }
    },
    deleteTodoItem(id: string) {
      this.todoItems = this.todoItems.filter(item => item.id !== id)
    }
  },
  getters: {
    completedCount: (state) => state.todoItems.filter(item => item.done).length,
    totalCount: (state) => state.todoItems.length,
    finishedTodos: (state) => state.todoItems.filter(item => item.done),
    getTodoById: (state) => (id: string) => state.todoItems.find(item => item.id === id)
  }
})


import { defineStore } from 'pinia'
import { nanoid } from 'nanoid'

interface Subtask {
  id: string
  label: string
  done: boolean
  createdAt: Date
  parentId: string
}

interface Todo {
  id: string
  label: string
  done: boolean
  createdAt: Date
  subtasks?: Subtask[]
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
    },
    addSubtask(parentId: string, label: string) {
      const parentTodo = this.getTodoById(parentId)
      if (parentTodo) {
        if (!parentTodo.subtasks) {
          parentTodo.subtasks = []
        }
        parentTodo.subtasks.push({
          id: 'subtask-' + nanoid(),
          label,
          done: false,
          createdAt: new Date(),
          parentId
        })
      }
    },
    updateSubtaskStatus(subtaskId: string, done: boolean) {
      const subtask = this.getSubtaskById(subtaskId)
      if (subtask) {
        subtask.done = done
      }
    },
    editSubtask(subtaskId: string, newLabel: string) {
      const subtask = this.getSubtaskById(subtaskId)
      if (subtask) {
        subtask.label = newLabel
      }
    },
    deleteSubtask(subtaskId: string) {
      for (const todo of this.todoItems) {
        if (todo.subtasks) {
          todo.subtasks = todo.subtasks.filter(subtask => subtask.id !== subtaskId)
        }
      }
    }
  },
  getters: {
    completedCount: (state) => state.todoItems.filter(item => item.done).length,
    totalCount: (state) => state.todoItems.length,
    finishedTodos: (state) => state.todoItems.filter(item => item.done),
    getTodoById: (state) => (id: string) => state.todoItems.find(item => item.id === id),
    getSubtaskById: (state) => (subtaskId: string) => {
      for (const todo of state.todoItems) {
        if (todo.subtasks) {
          const subtask = todo.subtasks.find(s => s.id === subtaskId)
          if (subtask) return subtask
        }
      }
      return null
    },
    getTodoWithSubtasks: (state) => (todoId: string) => {
      const todo = state.todoItems.find(item => item.id === todoId)
      return todo ? { ...todo, subtasks: todo.subtasks || [] } : null
    }
  }
})

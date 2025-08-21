
import { setActivePinia, createPinia } from 'pinia'
import { useTodoStore } from '../../app/stores/todoStore'
import { describe, it, expect, beforeEach } from 'vitest'

describe('Todo Store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds a new todo item', () => {
    const store = useTodoStore()
    store.addTodoItem('New Todo')
    expect(store.todoItems.length).toBe(5)
    expect(store.todoItems[4].label).toBe('New Todo')
    expect(store.todoItems[4].done).toBe(false)
  })

  it('updates a todo status', () => {
    const store = useTodoStore()
    const todo = store.todoItems[0]
    store.updateTodoStatus(todo.id, true)
    const updatedTodo = store.getTodoById(todo.id)
    expect(updatedTodo?.done).toBe(true)
  })

  it('edits a todo item', () => {
    const store = useTodoStore()
    const todo = store.todoItems[0]
    store.editTodoItem(todo.id, 'Updated Label')
    const updatedTodo = store.getTodoById(todo.id)
    expect(updatedTodo?.label).toBe('Updated Label')
  })

  it('deletes a todo item', () => {
    const store = useTodoStore()
    const todo = store.todoItems[0]
    store.deleteTodoItem(todo.id)
    expect(store.todoItems.length).toBe(3)
    expect(store.getTodoById(todo.id)).toBeUndefined()
  })

  it('returns the completed count', () => {
    const store = useTodoStore()
    expect(store.completedCount).toBe(2)
    store.updateTodoStatus(store.todoItems[0].id, true)
    expect(store.completedCount).toBe(3)
  })

  it('returns the total count', () => {
    const store = useTodoStore()
    expect(store.totalCount).toBe(4)
    store.addTodoItem('Another Todo')
    expect(store.totalCount).toBe(5)
  })

  it('returns finished todos', () => {
    const store = useTodoStore()
    expect(store.finishedTodos.length).toBe(2)
    store.updateTodoStatus(store.todoItems[0].id, true)
    expect(store.finishedTodos.length).toBe(3)
  })

  it('returns a todo by id', () => {
    const store = useTodoStore()
    const todo = store.todoItems[1]
    const foundTodo = store.getTodoById(todo.id)
    expect(foundTodo).toEqual(todo)
  })
})

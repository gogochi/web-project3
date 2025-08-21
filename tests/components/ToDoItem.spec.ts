
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import ToDoItem from '../../app/components/ToDoItem.vue'
import { useTodoStore } from '../../app/stores/todoStore'
import { describe, it, expect, beforeEach, vi } from 'vitest'

describe('ToDoItem.vue', () => {
  let wrapper

  const props = {
    id: 'todo-1',
    label: 'Test Todo',
    done: false,
  }

  beforeEach(() => {
    wrapper = mount(ToDoItem, {
      props,
      global: {
        plugins: [createTestingPinia()],
        stubs: {
          ToDoItemEditForm: true,
        },
      },
    })
  })

  it('renders correctly', () => {
    expect(wrapper.html()).toContain('<input type="checkbox" id="todo-1">')
    expect(wrapper.html()).toContain('<label for="todo-1">Test Todo</label>')
    expect(wrapper.html()).toContain('<button>Edit</button>')
    expect(wrapper.html()).toContain('<button>Delete</button>')
  })

  it('calls updateTodoStatus when checkbox is clicked', async () => {
    const store = useTodoStore()
    const checkbox = wrapper.find('input[type="checkbox"]')
    await checkbox.setValue(true)
    expect(store.updateTodoStatus).toHaveBeenCalledWith('todo-1', true)
  })

  it('calls deleteTodoItem when delete button is clicked', async () => {
    const store = useTodoStore()
    await wrapper.find('button:last-of-type').trigger('click')
    expect(store.deleteTodoItem).toHaveBeenCalledWith('todo-1')
  })

  it('shows ToDoItemEditForm when edit button is clicked', async () => {
    await wrapper.find('button:first-of-type').trigger('click')
    expect(wrapper.vm.isEditing).toBe(true)
  })
})

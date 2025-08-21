
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import ToDoForm from '../../app/components/ToDoForm.vue'
import { useTodoStore } from '../../app/stores/todoStore'
import { describe, it, expect, beforeEach } from 'vitest'

describe('ToDoForm.vue', () => {
  let wrapper

  beforeEach(() => {
    wrapper = mount(ToDoForm, {
      global: {
        plugins: [createTestingPinia()],
      },
    })
  })

  it('renders correctly', () => {
    expect(wrapper.html()).toContain('<label for="new-todo-input">New todo</label>')
    expect(wrapper.html()).toContain('<input type="text" id="new-todo-input" name="new-todo">')
    expect(wrapper.html()).toContain('<button type="submit">Add</button>')
  })

  it('calls onSubmit when the form is submitted', async () => {
    const input = wrapper.find('#new-todo-input')
    await input.setValue('New Todo')
    await wrapper.find('form').trigger('submit.prevent')
    const store = useTodoStore()
    expect(store.addTodoItem).toHaveBeenCalledWith('New Todo')
  })

  it('clears the input field after submission', async () => {
    const input = wrapper.find('#new-todo-input')
    await input.setValue('New Todo')
    await wrapper.find('form').trigger('submit.prevent')
    expect(input.element.value).toBe('')
  })

  it('does not call addTodoItem if the label is empty', async () => {
    const store = useTodoStore()
    await wrapper.find('form').trigger('submit.prevent')
    expect(store.addTodoItem).not.toHaveBeenCalled()
  })
})

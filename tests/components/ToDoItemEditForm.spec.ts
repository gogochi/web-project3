
import { mount } from '@vue/test-utils'
import { createTestingPinia } from '@pinia/testing'
import ToDoItemEditForm from '../../app/components/ToDoItemEditForm.vue'
import { useTodoStore } from '../../app/stores/todoStore'
import { describe, it, expect, beforeEach } from 'vitest'

describe('ToDoItemEditForm.vue', () => {
  let wrapper

  const props = {
    todoId: 'todo-1',
    currentLabel: 'Test Todo',
  }

  beforeEach(() => {
    wrapper = mount(ToDoItemEditForm, {
      props,
      global: {
        plugins: [createTestingPinia()],
      },
    })
  })

  it('renders correctly', () => {
    expect(wrapper.find('input[type="text"]').element.value).toBe('Test Todo')
    expect(wrapper.html()).toContain('<button type="submit">Save</button>')
    expect(wrapper.html()).toContain('<button type="button">Cancel</button>')
  })

  it('calls editTodoItem when the form is submitted', async () => {
    const store = useTodoStore()
    const input = wrapper.find('input[type="text"]')
    await input.setValue('Updated Todo')
    await wrapper.find('form').trigger('submit.prevent')
    expect(store.editTodoItem).toHaveBeenCalledWith('todo-1', 'Updated Todo')
  })

  it('emits edit-finished when the form is submitted', async () => {
    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.emitted('edit-finished')).toBeTruthy()
  })

  it('emits edit-cancelled when the cancel button is clicked', async () => {
    await wrapper.find('button[type="button"]').trigger('click')
    expect(wrapper.emitted('edit-cancelled')).toBeTruthy()
  })

  it('does not call editTodoItem if the new label is empty', async () => {
    const store = useTodoStore()
    const input = wrapper.find('input[type="text"]')
    await input.setValue('')
    await wrapper.find('form').trigger('submit.prevent')
    expect(store.editTodoItem).not.toHaveBeenCalled()
  })
})

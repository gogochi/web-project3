<template>
  <div class="container mx-auto p-4">
    <div v-if="todo" class="max-w-2xl mx-auto">
      <div class="mb-6">
        <NuxtLink :to="`/todos/${todo.id}`" class="text-blue-600 hover:text-blue-800 text-sm">
          ← Back to Todo
        </NuxtLink>
        <h1 class="text-2xl font-bold mt-2 mb-2">Subtasks</h1>
        <div class="bg-gray-100 p-3 rounded-lg">
          <h2 class="font-medium text-gray-800">{{ todo.label }}</h2>
          <span class="text-sm text-gray-600">
            {{ todo.done ? '✓ Completed' : '○ Pending' }}
          </span>
        </div>
      </div>

      <div class="mb-6">
        <h3 class="text-lg font-medium mb-3">Add New Subtask</h3>
        <form @submit.prevent="addNewSubtask" class="flex gap-2">
          <input
            v-model="newSubtaskLabel"
            type="text"
            placeholder="Enter subtask description..."
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
          <button
            type="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Add
          </button>
        </form>
      </div>

      <div v-if="subtasks.length > 0" class="space-y-3">
        <h3 class="text-lg font-medium">Subtasks ({{ completedSubtasksCount }}/{{ subtasks.length }})</h3>
        
        <div
          v-for="subtask in subtasks"
          :key="subtask.id"
          class="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow"
        >
          <input
            :id="subtask.id"
            type="checkbox"
            :checked="subtask.done"
            @change="toggleSubtaskStatus(subtask.id, $event.target.checked)"
            class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          >
          
          <div class="flex-1">
            <label
              :for="subtask.id"
              :class="[
                'cursor-pointer',
                subtask.done ? 'line-through text-gray-500' : 'text-gray-900'
              ]"
            >
              {{ subtask.label }}
            </label>
            <div class="text-xs text-gray-400">
              Created: {{ formatDate(subtask.createdAt) }}
            </div>
          </div>

          <div class="flex gap-1">
            <button
              @click="startEditing(subtask.id)"
              class="px-2 py-1 text-xs text-blue-600 hover:text-blue-800"
            >
              Edit
            </button>
            <button
              @click="deleteSubtask(subtask.id)"
              class="px-2 py-1 text-xs text-red-600 hover:text-red-800"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-8 text-gray-500">
        <p>No subtasks yet. Add one above to get started!</p>
      </div>
    </div>

    <div v-else class="text-center py-8">
      <p class="text-gray-500">Todo not found</p>
      <NuxtLink to="/todos" class="text-blue-600 hover:text-blue-800 mt-2 inline-block">
        ← Back to Todos
      </NuxtLink>
    </div>

    <!-- Edit Modal -->
    <div v-if="editingSubtaskId" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-lg font-medium mb-4">Edit Subtask</h3>
        <form @submit.prevent="saveEdit">
          <input
            v-model="editLabel"
            type="text"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            required
          >
          <div class="flex gap-2 justify-end">
            <button
              type="button"
              @click="cancelEdit"
              class="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const todoStore = useTodoStore()

const todoId = route.params.id as string
const todo = computed(() => todoStore.getTodoWithSubtasks(todoId))
const subtasks = computed(() => todo.value?.subtasks || [])
const completedSubtasksCount = computed(() => subtasks.value.filter(s => s.done).length)

const newSubtaskLabel = ref('')
const editingSubtaskId = ref<string | null>(null)
const editLabel = ref('')

const addNewSubtask = () => {
  if (newSubtaskLabel.value.trim()) {
    todoStore.addSubtask(todoId, newSubtaskLabel.value.trim())
    newSubtaskLabel.value = ''
  }
}

const toggleSubtaskStatus = (subtaskId: string, done: boolean) => {
  todoStore.updateSubtaskStatus(subtaskId, done)
}

const startEditing = (subtaskId: string) => {
  const subtask = todoStore.getSubtaskById(subtaskId)
  if (subtask) {
    editingSubtaskId.value = subtaskId
    editLabel.value = subtask.label
  }
}

const saveEdit = () => {
  if (editingSubtaskId.value && editLabel.value.trim()) {
    todoStore.editSubtask(editingSubtaskId.value, editLabel.value.trim())
    cancelEdit()
  }
}

const cancelEdit = () => {
  editingSubtaskId.value = null
  editLabel.value = ''
}

const deleteSubtask = (subtaskId: string) => {
  if (confirm('Are you sure you want to delete this subtask?')) {
    todoStore.deleteSubtask(subtaskId)
  }
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString()
}

// Redirect if todo not found
watch(todo, (newTodo) => {
  if (newTodo === null) {
    navigateTo('/todos')
  }
}, { immediate: true })
</script>
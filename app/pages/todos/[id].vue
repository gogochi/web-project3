<template>
  <div class="container mx-auto p-4">
    <div v-if="todo" class="max-w-2xl mx-auto">
      <div class="mb-6">
        <NuxtLink to="/todos" class="text-blue-600 hover:text-blue-800 text-sm">
          ← Back to Todo List
        </NuxtLink>
        <h1 class="text-2xl font-bold mt-2 mb-4">Todo Details</h1>
      </div>

      <div class="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div class="flex items-center gap-3 mb-4">
          <input
            type="checkbox"
            :checked="todo.done"
            @change="toggleStatus"
            class="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          >
          <h2 :class="[
            'text-xl font-medium',
            todo.done ? 'line-through text-gray-500' : 'text-gray-900'
          ]">
            {{ todo.label }}
          </h2>
        </div>
        
        <div class="text-sm text-gray-600 mb-4">
          <p><strong>Status:</strong> {{ todo.done ? 'Completed' : 'Incomplete' }}</p>
          <p><strong>Created:</strong> {{ formatDate(todo.createdAt) }}</p>
          <p><strong>Subtasks:</strong> {{ subtaskCount }} subtasks
            <span v-if="subtaskCount > 0">({{ completedSubtasks }}/{{ subtaskCount }} completed)</span>
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <NuxtLink
            :to="`/todos/${todo.id}/subtasks`"
            class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
          >
            Manage Subtasks ({{ subtaskCount }})
          </NuxtLink>
          
          <button
            @click="startEditing"
            class="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 text-sm"
          >
            Edit
          </button>
          
          <button
            @click="onDelete"
            class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
          >
            Delete
          </button>
        </div>
      </div>

      <!-- Quick Subtask View -->
      <div v-if="subtasks.length > 0" class="bg-gray-50 rounded-lg p-4 mb-6">
        <h3 class="font-medium mb-3">Recent Subtasks</h3>
        <div class="space-y-2">
          <div
            v-for="subtask in subtasks.slice(0, 3)"
            :key="subtask.id"
            class="flex items-center gap-2 text-sm"
          >
            <span :class="subtask.done ? 'text-green-600' : 'text-gray-400'">
              {{ subtask.done ? '✓' : '○' }}
            </span>
            <span :class="subtask.done ? 'line-through text-gray-500' : 'text-gray-700'">
              {{ subtask.label }}
            </span>
          </div>
          <div v-if="subtasks.length > 3" class="text-xs text-gray-500 mt-2">
            ... and {{ subtasks.length - 3 }} more
          </div>
        </div>
      </div>

      <!-- Edit Form Modal -->
      <div v-if="isEditing" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div class="bg-white rounded-lg p-6 w-full max-w-md">
          <h3 class="text-lg font-medium mb-4">Edit Todo</h3>
          <ToDoItemEditForm
            :todoId="todo.id"
            :currentLabel="todo.label"
            @edit-finished="onEditFinished"
            @edit-cancelled="onEditCancelled"
          />
        </div>
      </div>
    </div>

    <div v-else class="text-center py-8">
      <p class="text-gray-500">Todo not found</p>
      <NuxtLink to="/todos" class="text-blue-600 hover:text-blue-800 mt-2 inline-block">
        ← Back to Todo List
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute()
const router = useRouter()
const todoStore = useTodoStore()

const todoId = route.params.id as string
const todo = computed(() => todoStore.getTodoWithSubtasks(todoId))
const subtasks = computed(() => todo.value?.subtasks || [])
const subtaskCount = computed(() => subtasks.value.length)
const completedSubtasks = computed(() => subtasks.value.filter(s => s.done).length)

const isEditing = ref(false)

const toggleStatus = () => {
  if (todo.value) {
    todoStore.updateTodoStatus(todo.value.id, !todo.value.done)
  }
}

const startEditing = () => {
  isEditing.value = true
}

const onEditFinished = () => {
  isEditing.value = false
}

const onEditCancelled = () => {
  isEditing.value = false
}

const onDelete = () => {
  if (todo.value && confirm('Are you sure you want to delete this todo and all its subtasks?')) {
    todoStore.deleteTodoItem(todo.value.id)
    router.push('/todos')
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

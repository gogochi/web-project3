<template>
  <div class="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition-shadow">
    <input
      :id="subtask.id"
      type="checkbox"
      :checked="subtask.done"
      @change="$emit('toggle', subtask.id, $event.target.checked)"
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
        @click="$emit('edit', subtask.id)"
        class="px-2 py-1 text-xs text-blue-600 hover:text-blue-800"
      >
        Edit
      </button>
      <button
        @click="$emit('delete', subtask.id)"
        class="px-2 py-1 text-xs text-red-600 hover:text-red-800"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Subtask {
  id: string
  label: string
  done: boolean
  createdAt: Date
  parentId: string
}

interface Props {
  subtask: Subtask
}

defineProps<Props>()

defineEmits<{
  toggle: [id: string, done: boolean]
  edit: [id: string]
  delete: [id: string]
}>()

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString()
}
</script>
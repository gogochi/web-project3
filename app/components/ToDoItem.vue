<template>
  <div class="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
    <div v-if="!isEditing">
      <div class="flex items-start gap-3">
        <input
          type="checkbox"
          :id="id"
          :checked="done"
          @change="onCheckboxChange"
          class="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-1"
        />
        <div class="flex-1 min-w-0">
          <label 
            :for="id" 
            :class="[
              'block text-sm font-medium cursor-pointer',
              done ? 'line-through text-gray-500' : 'text-gray-900'
            ]"
          >
            {{ label }}
          </label>
          
          <div v-if="subtaskCount > 0" class="mt-1">
            <span class="text-xs text-gray-500">
              {{ completedSubtasks }}/{{ subtaskCount }} subtasks completed
            </span>
          </div>

          <div class="flex items-center gap-2 mt-2">
            <NuxtLink 
              :to="`/todos/${id}`" 
              class="text-xs text-blue-600 hover:text-blue-800"
            >
              View Details
            </NuxtLink>
            
            <NuxtLink 
              v-if="subtaskCount > 0" 
              :to="`/todos/${id}/subtasks`" 
              class="text-xs text-green-600 hover:text-green-800"
            >
              Subtasks ({{ subtaskCount }})
            </NuxtLink>
            
            <button 
              @click="isEditing = true" 
              class="text-xs text-gray-600 hover:text-gray-800"
            >
              Edit
            </button>
            
            <button 
              @click="onDelete" 
              class="text-xs text-red-600 hover:text-red-800"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="border-t border-gray-200 pt-3 mt-3">
      <ToDoItemEditForm
        :todoId="id"
        :currentLabel="label"
        @edit-finished="isEditing = false"
        @edit-cancelled="isEditing = false"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  label: string
  done: boolean
  id: string
}

const props = defineProps<Props>()

const todoStore = useTodoStore()
const isEditing = ref(false)

const todo = computed(() => todoStore.getTodoWithSubtasks(props.id))
const subtasks = computed(() => todo.value?.subtasks || [])
const subtaskCount = computed(() => subtasks.value.length)
const completedSubtasks = computed(() => subtasks.value.filter(s => s.done).length)

const onCheckboxChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  todoStore.updateTodoStatus(props.id, target.checked)
}

const onDelete = () => {
  if (confirm('Are you sure you want to delete this todo and all its subtasks?')) {
    todoStore.deleteTodoItem(props.id)
  }
}
</script>

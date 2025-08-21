<template>
  <UCard class="max-w-md mx-auto">
    <template #header>
      <h2 class="text-xl font-semibold text-center">Add New Todo</h2>
    </template>
    
    <UForm @submit="onSubmit" class="space-y-4">
      <UFormGroup label="New todo" name="todo">
        <UInput
          v-model.lazy.trim="label"
          placeholder="Enter your todo item..."
          required
        />
      </UFormGroup>
      
      <UButton type="submit" block :disabled="!label.trim()">
        Add Todo
      </UButton>
    </UForm>
  </UCard>
</template>

<script>
import { useTodoStore } from '../stores/todoStore';

export default {
  data() {
    return {
      label: ''
    };
  },
  methods: {
    onSubmit() {
      if (this.label.trim()) {
        const store = useTodoStore();
        store.addTodoItem(this.label);
        this.label = '';
      }
    }
  }
};
</script>


<template>
  <UCard>
    <UForm @submit="onSubmit" class="space-y-4">
      <UFormGroup label="Edit todo" name="todo">
        <UInput 
          v-model="newLabel" 
          placeholder="Update your todo item..."
          required
          @keyup.escape="onCancel"
        />
      </UFormGroup>
      
      <div class="flex gap-2 justify-end">
        <UButton 
          type="submit" 
          color="primary"
          :disabled="!newLabel.trim()"
        >
          Save
        </UButton>
        <UButton 
          type="button" 
          color="gray" 
          variant="outline"
          @click="onCancel"
        >
          Cancel
        </UButton>
      </div>
    </UForm>
  </UCard>
</template>

<script>
import { useTodoStore } from '../stores/todoStore';

export default {
  props: {
    todoId: {
      type: String,
      required: true
    },
    currentLabel: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      newLabel: this.currentLabel
    };
  },
  methods: {
    onSubmit() {
      if (this.newLabel.trim()) {
        const store = useTodoStore();
        store.editTodoItem(this.todoId, this.newLabel);
        this.$emit('edit-finished');
      }
    },
    onCancel() {
      this.$emit('edit-cancelled');
    }
  }
};
</script>


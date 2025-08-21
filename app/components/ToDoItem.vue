<template>
  <div>
    <div v-if="!isEditing">
      <input
        type="checkbox"
        :id="id"
        :checked="done"
        @change="onCheckboxChange"
      />
      <label :for="id">{{ label }}</label>
      <button @click="isEditing = true">Edit</button>
      <button @click="onDelete">Delete</button>
    </div>
    <ToDoItemEditForm
      v-else
      :todoId="id"
      :currentLabel="label"
      @edit-finished="isEditing = false"
      @edit-cancelled="isEditing = false"
    />
  </div>
</template>

<script>
import { useTodoStore } from '../stores/todoStore';
import ToDoItemEditForm from './ToDoItemEditForm.vue';

export default {
  components: {
    ToDoItemEditForm
  },
  props: {
    label: {
      type: String,
      required: true
    },
    done: {
      type: Boolean,
      required: true
    },
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      isEditing: false
    };
  },
  methods: {
    onCheckboxChange(event) {
      const store = useTodoStore();
      store.updateTodoStatus(this.id, event.target.checked);
    },
    onDelete() {
      const store = useTodoStore();
      store.deleteTodoItem(this.id);
    }
  }
};
</script>

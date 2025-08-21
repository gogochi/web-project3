<template>
  <div>
    <div v-if="todo">
      <h1>Todo Details</h1>
      <p><strong>Label:</strong> {{ todo.label }}</p>
      <p><strong>Status:</strong> {{ todo.done ? 'Completed' : 'Incomplete' }}</p>
      <p><strong>Created At:</strong> {{ todo.createdAt }}</p>
      <ToDoItemEditForm
        :todoId="todo.id"
        :currentLabel="todo.label"
        @edit-finished="onEditFinished"
        @edit-cancelled="onEditCancelled"
      />
      <button @click="onDelete">Delete</button>
    </div>
    <div v-else>
      <p>Todo not found.</p>
    </div>
    <NuxtLink to="/todos">Back to Todo List</NuxtLink>
  </div>
</template>

<script>
import { useTodoStore } from '../../stores/todoStore';
import { useRoute, useRouter } from 'vue-router';
import ToDoItemEditForm from '../../components/ToDoItemEditForm.vue';

export default {
  components: {
    ToDoItemEditForm
  },
  setup() {
    const store = useTodoStore();
    const route = useRoute();
    const router = useRouter();
    const todo = store.getTodoById(route.params.id);

    const onEditFinished = () => {
      // No need to do anything here, the form handles the update
    };

    const onEditCancelled = () => {
      // No need to do anything here
    };

    const onDelete = () => {
      if (todo) {
        store.deleteTodoItem(todo.id);
        router.push('/todos');
      }
    };

    return { todo, onEditFinished, onEditCancelled, onDelete };
  }
};
</script>

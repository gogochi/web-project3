<template>
  <div>
    <h1>Finished Todos</h1>
    <ul>
      <li v-for="todo in finishedTodos" :key="todo.id">
        <ToDoItem
          :id="todo.id"
          :label="todo.label"
          :done="todo.done"
        />
      </li>
    </ul>
    <NuxtLink to="/todos">Back to All Todos</NuxtLink>
  </div>
</template>

<script>
import { useTodoStore } from '../../stores/todoStore';
import { storeToRefs } from 'pinia';
import ToDoItem from '../../components/ToDoItem.vue';

export default {
  components: {
    ToDoItem
  },
  setup() {
    const store = useTodoStore();
    const { finishedTodos } = storeToRefs(store);
    return { finishedTodos };
  }
};
</script>

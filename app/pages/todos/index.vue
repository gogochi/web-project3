<template>
  <div>
    <h1>Todo List</h1>
    <p>{{ completedCount }} of {{ totalCount }} completed</p>
    <ToDoForm />
    <ul>
      <li v-for="todo in todos" :key="todo.id">
        <ToDoItem
          :id="todo.id"
          :label="todo.label"
          :done="todo.done"
        />
      </li>
    </ul>
    <NuxtLink to="/todos/finished">View Finished Todos</NuxtLink>
  </div>
</template>

<script>
import { useTodoStore } from '../../stores/todoStore';
import { storeToRefs } from 'pinia';
import ToDoForm from '../../components/ToDoForm.vue';
import ToDoItem from '../../components/ToDoItem.vue';

export default {
  components: {
    ToDoForm,
    ToDoItem
  },
  setup() {
    const store = useTodoStore();
    const { todoItems: todos, completedCount, totalCount } = storeToRefs(store);
    return { todos, completedCount, totalCount };
  }
};
</script>

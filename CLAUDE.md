# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Start development server:**
```bash
npm run dev
```
Runs on http://localhost:3000

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

**Run tests:**
```bash
npm test
```
Uses Vitest with jsdom environment and Vue Test Utils

## Project Architecture

This is a **Nuxt 4 application** with Pinia for state management, implementing a TODO application.

### Key Technologies
- **Nuxt 4** with file-based routing
- **Pinia** for state management (`@pinia/nuxt` module)
- **Vue 3 Composition API** for components
- **TypeScript** with Nuxt-managed config references
- **Vitest** for testing with jsdom environment
- **nanoid** for unique ID generation

### Application Structure

**Core State Management:**
- `app/stores/todoStore.ts` - Central Pinia store managing all TODO operations
- Uses `nanoid` for generating unique IDs with "todo-" prefix
- Manages CRUD operations: add, update status, edit label, delete
- Provides getters for completed count, total count, finished todos, and individual todo lookup

**Routing Architecture (Nuxt file-based):**
- `app/pages/todos/index.vue` - Main TODO list page
- `app/pages/todos/finished.vue` - Filtered view for completed todos
- `app/pages/todos/[id].vue` - Individual todo detail/edit page

**Component Hierarchy:**
- `app/app.vue` - Root application shell with navigation
- `app/components/ToDoForm.vue` - New todo creation form
- `app/components/ToDoItem.vue` - Individual todo list item with inline editing
- `app/components/ToDoItemEditForm.vue` - Dedicated editing form component

### Data Flow Patterns

**Todo Structure:**
```typescript
interface Todo {
  id: string        // "todo-" + nanoid()
  label: string     // Todo description
  done: boolean     // Completion status
  createdAt: Date   // Creation timestamp
}
```

**Store Actions:**
- `addTodoItem(label)` - Creates new todo
- `updateTodoStatus(id, done)` - Toggles completion
- `editTodoItem(id, newLabel)` - Updates description
- `deleteTodoItem(id)` - Removes todo

**Component Communication:**
- Components directly use the Pinia store (no props drilling for state)
- Edit forms emit events to parent components for UI state management
- Navigation uses NuxtLink for client-side routing

### Testing Strategy

Tests are located in `/tests` directory mirroring the app structure:
- Component tests use Vue Test Utils with Vitest
- Store tests use Pinia testing utilities
- Environment configured for jsdom with global test utilities

### Configuration Notes

- `nuxt.config.ts` enables Pinia module and devtools
- TypeScript config uses Nuxt-generated references (don't modify manually)
- Vitest configured with Vue plugin and jsdom environment
- No custom layouts - navigation handled in root app.vue

## Development Guidelines

- Use the existing Pinia store patterns when adding new state
- Follow Nuxt file-based routing conventions for new pages
- Maintain the component composition pattern (dedicated edit forms vs inline editing)
- Test both component behavior and store logic
- Use nanoid for any new ID generation needs
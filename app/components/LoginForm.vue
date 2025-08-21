<script setup lang="ts">
const fields = ref([
  {
    name: 'email',
    type: 'text',
    label: 'Email',
    placeholder: 'Enter your email'
  },
  {
    name: 'password',
    type: 'password',
    label: 'Password',
    placeholder: 'Enter your password'
  }
])

const formData = ref({
  email: '',
  password: ''
})

const onSubmit = (data: any) => {
  console.log('Login attempt:', data)
  // Handle login logic here
}
</script>

<template>
  <UCard class="max-w-md mx-auto">
    <template #header>
      <h2 class="text-xl font-semibold text-center">Login</h2>
    </template>
    
    <UForm :state="formData" @submit="onSubmit" class="space-y-4">
      <UFormGroup 
        v-for="field in fields" 
        :key="field.name"
        :label="field.label"
        :name="field.name"
      >
        <UInput 
          v-model="formData[field.name]" 
          :type="field.type"
          :placeholder="field.placeholder"
          required
        />
      </UFormGroup>
      
      <UButton type="submit" block>
        Login
      </UButton>
    </UForm>
  </UCard>
</template>
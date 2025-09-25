<script setup lang="ts">
import {useFetch} from "nuxt/app";
import {useRoute} from "#imports";
import {FetchError} from "ofetch";
import type { Task } from "~/lib/db/schema"
import {ref, watchEffect} from "vue";
const route = useRoute();
const { data: task, error, status } = await useFetch<Task>(`/api/tasks/${route.params.id}`, {
  lazy: true,
  default: () => ({ id: 0, title: "", done: false, createdAt: Date.now(), updatedAt: Date.now() }),
})

const showForm = ref(false);
const title = ref("")
const errorString = ref("");

watchEffect(() => { title.value = task.value?.title ?? "" })

async function onSubmit() {
  try {
    errorString.value = ""
    status.value = "pending"
    await $fetch(`/api/tasks/${route.params.id}`, {
      method: "PATCH",
      body: { title: title.value },
    })
    showForm.value = false
    if (task.value) task.value.title = title.value // optimistic update
    status.value = "success"
  } catch (e) {
    status.value = "error"
    const err = e as FetchError
    errorString.value = (err as any)?.statusMessage || "Unknown error occurred"
    console.error(errorString.value)
  }
}

async function onDelete() {
  try {
    errorString.value = ""
    status.value = "pending"
    await $fetch(`/api/tasks/${route.params.id}`, {
      method: "DELETE",
    })
    navigateTo({ name: 'index' })
  } catch (e) {
    status.value = "error"
    const err = e as FetchError
    errorString.value = (err as any)?.statusMessage || "Unknown error occurred"
    console.error(errorString.value)
  }
}

</script>

<template>
  <div>
    <article v-if="status === 'pending'" aria-busy="true" />
    <article v-else-if="error" class="error">
      {{ error.statusMessage }}
    </article>
    <article v-else-if="errorString" class="error">
      {{ errorString }}
    </article>
    <div v-else>
      <article v-if="task">
        {{ task.title }}
      </article>
    </div>
<div class="flex items-center justify-between space-x-2 button-container gap-2">
  <button
    class="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white !rounded-full"
    @click="onDelete"
  >
    Delete
  </button>
    <button
        class="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white !rounded-full"
        @click="showForm = !showForm"
    >
      Edit
    </button>

      </div>
    <div v-if="showForm">
        <form @submit.prevent="onSubmit">
          <label>
            Task
            <input v-model="title" name="title">
          </label>
          <div class="button-container">
            <button  class="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white !rounded-full">Save</button>
          </div>
        </form>
      </div>
  </div>
</template>

<style scoped>

</style>
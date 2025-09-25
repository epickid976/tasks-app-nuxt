<script setup lang="ts">
import { FetchError } from "ofetch";
import {ref} from "vue";
import {navigateTo} from "nuxt/app";

const errorMessage = ref("");
const loading = ref(false);
const taskName = ref("");

async function onSubmit() {
  if (!taskName.value.trim()) {
    errorMessage.value = "Task is required";
    return;
  }
  try {
    loading.value = true;
    errorMessage.value = "";
    const result = await $fetch('/api/tasks', {
      method: "POST",
      body: {
        title: taskName.value,
      },
    });
    navigateTo({
      name: 'tasks-id',
      params: {
        id: result.id,
      },
    })
  } catch (e) {
    const error = e as FetchError;
    errorMessage.value = error.statusMessage || "Unknown error occurred";
  }
}
</script>

<template>
  <div>
    <article v-if="loading" aria-busy="true" />
    <article v-else-if="errorMessage" class="error">
      {{ errorMessage }}
    </article>
    <form @submit.prevent="onSubmit">
      <label>
        Task
        <input v-model="taskName" name="title">
      </label>
      <div class="button-container">
        <button  class="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white !rounded-full">Create</button>
      </div>
    </form>
  </div>
</template>

<style scoped>

</style>
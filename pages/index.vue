<script setup lang="ts">
import {useFetch} from "nuxt/app";

const { data: tasks, error, status } = await useFetch('/api/tasks', {
  lazy: true,
});


</script>

<template>
  <div>
    <article
        v-if="status === 'pending'"
        aria-busy="true"
    />
    <article
        v-else-if="error"
        class="error"
    >
      {{ error.statusMessage}}
    </article>
    <div v-else>
      <article
          v-for="task in tasks"
          :key="task.id"
      >
        {{ task.title}}
        <div class="button-container">
          <NuxtLink
              role="button"
              :to=" { name: 'tasks-id', params: { id: task.id } } "
              class="inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white !rounded-full"
          >View</NuxtLink>
        </div>
      </article>
    </div>
  </div>
</template>


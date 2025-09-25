<script setup lang="ts">

</script>

<template>
  <div>
    <AppNavBar />
    <main class="container">
      <slot />
    </main>
  </div>
</template>

<style>
@import "tailwindcss";

.error {
  color: red;
}

.button-container {
  display: flex;
  justify-content: end;
}
</style>
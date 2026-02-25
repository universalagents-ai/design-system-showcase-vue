<template>
  <Transition name="page" mode="out-in">
    <slot />
  </Transition>
</template>

<script setup lang="ts">
</script>

<style scoped>
.page-enter-active {
  transition: opacity 0.2s ease-out, transform 0.2s ease-out;
}
.page-leave-active {
  transition: opacity 0.15s ease-in;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.page-leave-to {
  opacity: 0;
}
</style>

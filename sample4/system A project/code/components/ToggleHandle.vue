
<template>
  <button class="handle" :class="{ collapsed: props.collapsed }" @click="emit('toggle')">
    <span v-if="!props.collapsed">‹</span>
    <span v-else>›</span>
  </button>
</template>

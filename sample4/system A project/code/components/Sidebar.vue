
<template>
  <aside class="sidebar" :class="{ collapsed }">
    <div class="title">
      <span v-if="!collapsed">Discover Music</span>
      <span v-else class="icon">✨</span>
    </div>

    <div class="nav">
      <div class="item active">
        <span class="lead icon">✨</span>
        <span v-if="!collapsed">Discover Music</span>
      </div>
      <div class="item">
        <span class="lead icon">♪</span>
        <span v-if="!collapsed">Newest Trend</span>
      </div>
    </div>
  </aside>
</template>

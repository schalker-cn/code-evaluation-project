<script setup lang="ts">
const items = [
  { title: 'niche cantonese pop', plays: '38K' },
  { title: 'accompanied by Eason Chan', plays: '4K' },
  { title: 'chinese pop | gentle on the ears', plays: '463M' },
  { title: 'music to relax yourself', plays: '120M' },
]
</script>

<template>
  <section class="wrap">
    <h3>Recommend Playlists</h3>
    <div class="row">
      <PlaylistCard v-for="(it,i) in items" :key="i" :title="it.title" :plays="it.plays" />
    </div>
  </section>
</template>

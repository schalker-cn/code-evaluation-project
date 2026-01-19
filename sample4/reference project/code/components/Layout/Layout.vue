

<template>
  <div id="layout-container" style="width: 75vw;margin: auto;">
    <n-layout>
      <base-header />
      <layout-left-menu />
      <n-layout-footer
        :style="{ background: mainStore.showMusicDetail ? mainStore.canvasBackground : 'var(--n-color)' }"
        v-if="!route.meta.hidden" :inverted="false" bordered>
        <footer-player />
      </n-layout-footer>
    </n-layout>
  </div>
</template>

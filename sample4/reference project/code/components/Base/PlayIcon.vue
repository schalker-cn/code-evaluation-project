
<template>
  <div
    :style="style"
    :class="['play-icon flex-items-justify-center', !style && 'right-4 bottom-4' ]"
  >
    <n-icon
      :component="PlayFilledAlt"
      :size="size ? size : 20"
      :color="color ? color : themeVars.primaryColor"
    />
  </div>
</template>

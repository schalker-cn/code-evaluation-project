
<template>
  <n-icon
    :size="size"
    :color="like ? themeVars.primaryColor : themeVars.textColor2"
    class="cursor-pointer"
  >
    <Transition name="scale" mode="out-in">
      <Heart v-if="like" />
      <HeartOutline v-else />
    </Transition>
  </n-icon>
</template>

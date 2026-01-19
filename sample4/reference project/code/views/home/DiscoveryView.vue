
<template>
  <div class="p-6">
    <div ref="hoverRef" class="relative cursor-pointer">
      <n-carousel effect="card" dot-type="line" draggable :autoplay="!isHovered" :current-index="currentIndex"
        prev-slide-style="transform: translateX(-150%) translateZ(-450px);opacity:1"
        next-slide-style="transform: translateX(50%) translateZ(-450px);opacity:1" style="height: 250px"
        :show-dots="true">
        <n-carousel-item v-for="item in banners" :key="item.imageUrl" :style="{ width: '50%' }">
          <load-img loading-height="250px" class-name="w-full h-full rounded cursor-pointer cover-banner"
            :src="item.imageUrl" />
        </n-carousel-item>
      </n-carousel>
      <div class="absolute top-0 w-full">
        <div :class="[showArrowClass, 'left-20', 'toggle-arrow', 'bg-reverse-second-main dark-text-color']">
          <n-icon size="15">
            <ArrowBackIosSharp />
          </n-icon>
        </div>
        <div :class="[showArrowClass, 'right-20', 'toggle-arrow', 'bg-reverse-second-main dark-text-color']">
          <n-icon size="15">
            <ArrowForwardIosRound />
          </n-icon>
        </div>
      </div>
    </div>
    <p class="pb-4 text-xl">
      Recommend Playlists
    </p>
    <SongList :songs="SongsList" />
    <p class="py-4 text-xl">
      Recommend Songs
    </p>
    <n-grid x-gap="20" :y-gap="20" cols="2 s:2 m:3 l:3 xl:3 2xl:4" responsive="screen">
      <n-grid-item v-for="(item, index) in recommendSongList" :key="item.id" class="hover:bg-zinc-300/40
         dark:hover:bg-gray-700/30 rounded-md 
         transition-colors cursor-pointer">
        <div class="flex justify-between h-16">
          <div class="relative">
            <load-img loading-height="64px" class-name="w-16 h-16 rounded-md" :src="item.al.picUrl"
              :show-message="false" />
            <play-icon :size="15" class="cursor-pointer position-center" style="opacity: 1;width: 25px;height: 25px;" />
          </div>
          <div class="flex-1 ml-2 truncate">
            <p class="mt-1 text-base">
              <n-ellipsis>{{ item.name }}</n-ellipsis>
            </p>
            <p class="mt-2 w-full text-sm opacity-60">
              <n-ellipsis>{{ item.formatAuthor }}</n-ellipsis>
            </p>
          </div>
        </div>
      </n-grid-item>
    </n-grid>
  </div>
</template>



<template>
  <div class="banner">
    <img class="bg" src="https://dummyimage.com/1100x170/ff0000/ff0000&text=1" alt="" />
    <div class="overlay">
      <img src="https://dummyimage.com/780x200/0606fc/0606fc&text=1" alt="" />
      <div class="dots">
        <span v-for="i in 7" :key="i"></span>
      </div>
    </div>
  </div>
</template>

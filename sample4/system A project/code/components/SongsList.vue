
<template>
  <section class="wrap">
    <h3>Recommend Songs</h3>
    <div class="cols">
      <div class="col">
        <div v-for="(s, i) in left" :key="i" class="song">
          <div class="play">
            <img src="https://dummyimage.com/56x56/0606fc/0606fc&text=1" alt="">
            <div class="btn">▶</div>
          </div>
          <div class="meta">
            <div class="t">{{ s.title }}</div>
            <div class="a">{{ s.artist }}</div>
          </div>
        </div>
      </div>
      <div class="col">
        <div v-for="(s, i) in right" :key="i" class="song">
          <div class="play">
            <img src="https://dummyimage.com/56x56/0606fc/0606fc&text=1" alt="">
            <div class="btn">▶</div>
          </div>
          <div class="meta">
            <div class="t">{{ s.title }}</div>
            <div class="a">{{ s.artist }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

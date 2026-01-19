<template>
  <header class="topbar">
    <div class="spacer"></div>

    <div class="icons">
      <img class="small-square" src="https://dummyimage.com/24x24/0606fc/0606fc&text=1" alt="" />
    </div>

    <div
      class="user"
      @mouseenter="open = true"
      @mouseleave="open = false"
    >
      <img
        class="avatar"
        src="https://dummyimage.com/44x44/0606fc/0606fc&text=1"
        alt="avatar"
      />
      <span class="name">admin</span>

      <div v-show="open" class="dropdown">
        <div class="drop-item">Profile</div>
        <div class="drop-item">Logout</div>
      </div>
    </div>
  </header>
</template>

<!-- /src/components/Header.vue -->
<template>
  <div class="header">
    <div class="header-left">
      <div class="workbench-indicator">
        <div class="blue-square"></div>
        <span>Workbench</span>
      </div>
      <div class="workbench-button">Workbench</div>
    </div>
    <div class="header-right">
      <div class="user-menu" @click="toggleDropdown">
        <div class="avatar">
          <img src="https://dummyimage.com/32x32/0606fc/0606fc&text=1" alt="User Avatar" />
        </div>
        <span>admin</span>
        <div v-if="showDropdown" class="dropdown-menu">
          <div class="dropdown-item">Profile</div>
          <div class="dropdown-item">Logout</div>
        </div>
      </div>
    </div>
  </div>
</template>

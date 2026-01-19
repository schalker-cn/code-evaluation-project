
<template>
  <div class="page">
    <header class="top">
      <div class="brand">
        <span class="back">‹</span>
        <span class="title">Music House</span>
      </div>
      <div class="search">
        <input type="text" placeholder="try music for vlogger!" />
      </div>
      <div class="actions">⚙️</div>
    </header>

    <div class="body">
      <Sidebar :collapsed="collapsed" />
      <main class="content" :style="{ paddingLeft: '24px' }">
        <ToggleHandle :collapsed="collapsed" @toggle="collapsed = !collapsed" />
        <HeroBanner />
        <PlaylistRow />
        <SongsList />
      </main>
    </div>

    <PlayerBar />
  </div>
</template>

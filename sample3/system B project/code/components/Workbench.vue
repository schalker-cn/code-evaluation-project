<!-- /src/components/Workbench.vue -->
<template>
  <div class="workbench-container">
    <div class="greeting-card">
      <div class="user-avatar">
        <img src="https://dummyimage.com/64x64/0606fc/0606fc&text=1" alt="User Avatar" />
      </div>
      <div class="greeting-text">
        <h2>hello, admin</h2>
        <p>Today is another day full of energy!</p>
      </div>
      <div class="stats">
        <div class="stat-item">
          <div class="stat-label">Number of items</div>
          <div class="stat-value">25</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Upcoming</div>
          <div class="stat-value">4/16</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">Information</div>
          <div class="stat-value">12</div>
        </div>
      </div>
    </div>

    <div class="projects-section">
      <div class="section-header">
        <h3>Project</h3>
        <button class="more-button">More</button>
      </div>
      <div class="projects-grid">
        <ProjectCard 
          title="CRM Frontend" 
          description="Frontend project for managing customer relationships." 
        />
        <ProjectCard 
          title="Inventory Dashboard" 
          description="A web app to monitor and manage product inventory levels in real time." 
        />
        <ProjectCard 
          title="Task Tracker API" 
          description="Backend API service for handling task assignments, statuses, and notifications." 
        />
      </div>
    </div>
  </div>
</template>

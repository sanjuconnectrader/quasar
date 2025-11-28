<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary">
      <q-toolbar>
        <q-toolbar-title class="text-weight-bold">
          <div class="row items-center no-wrap">
            <q-icon name="database" size="28px" class="q-mr-sm" />
            Data Manager
          </div>
        </q-toolbar-title>

        <div class="q-mr-sm">Quasar v{{ $q.version }}</div>
        
        <!-- Optional: Add other header elements here -->
        <q-space />
        
        <!-- Example: User menu or additional actions -->
        <q-btn flat round dense icon="notifications" class="q-mr-xs">
          <q-badge color="red" floating rounded>3</q-badge>
        </q-btn>
        
        <q-btn flat round dense icon="person" />
      </q-toolbar>
    </q-header>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'

// Remove leftDrawerOpen and toggleLeftDrawer function since they're no longer needed
</script>

<style scoped>
/* Optional custom header styles */
.q-toolbar {
  min-height: 64px;
}

.q-toolbar__title {
  font-size: 1.25rem;
}
</style>
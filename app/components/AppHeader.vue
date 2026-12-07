<template>
  <UHeader title="Oatz." to="/">
    <UNavigationMenu :items="links" />

    <template #right>
      <UButton
        icon="i-simple-icons-github"
        to="https://github.com/Noppakalo"
        target="_blank"
        variant="ghost"
        aria-label="GitHub"
      />
      <UColorModeButton />
    </template>

    <template #body>
      <UNavigationMenu :items="links" orientation="vertical" class="-mx-2.5" />
    </template>
  </UHeader>
</template>

<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const links: NavigationMenuItem[] = [
  { label: 'เกี่ยวกับ', to: '#about' },
  { label: 'ทักษะ', to: '#skills' },
  { label: 'ประสบการณ์', to: '#experience' },
  { label: 'ผลงาน', to: '#projects' }
]
</script>

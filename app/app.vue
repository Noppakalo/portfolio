<template>
  <UApp>
    <AppHeader />
    <UMain>
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
    </UMain>
    <UFooter>
      <template #left>
        <p class="text-sm text-muted">© {{ new Date().getFullYear() }} {{ profile.name }}</p>
      </template>
    </UFooter>
  </UApp>
</template>

<script setup lang="ts">
import { profile } from '~/data/profile'

useSeoMeta({
  title: `${profile.name} — ${profile.role}`,
  description: profile.summary,
  ogTitle: `${profile.name} — ${profile.role}`,
  ogDescription: profile.summary,
  ogImage: profile.photo
})
</script>

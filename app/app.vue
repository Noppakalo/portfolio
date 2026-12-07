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

const title = `${profile.name} — ${profile.role}`
const photoUrl = profile.url + profile.photo

useHead({
  link: [{ rel: 'canonical', href: `${profile.url}/` }]
})

useSeoMeta({
  title,
  description: profile.summary,
  author: profile.name,
  ogType: 'website',
  ogUrl: `${profile.url}/`,
  ogSiteName: profile.nickname,
  ogLocale: 'th_TH',
  ogTitle: title,
  ogDescription: profile.summary,
  ogImage: photoUrl,
  ogImageWidth: 750,
  ogImageHeight: 1000,
  ogImageAlt: profile.name,
  // Portrait photo: the small square card crops it better than summary_large_image
  twitterCard: 'summary',
  twitterImage: photoUrl
})
</script>

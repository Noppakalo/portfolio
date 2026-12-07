<template>
  <UPageSection
    id="projects"
    headline="Projects"
    title="ผลงานเว็บไซต์"
    description="เว็บไซต์ที่ออกแบบและพัฒนาให้ลูกค้า ทั้งบน WordPress และเขียนเอง"
  >
    <UPageGrid>
      <UPageCard
        v-for="project in projects"
        :key="project.url"
        :title="project.name"
        :description="project.description"
        :to="project.url"
        target="_blank"
        variant="outline"
        spotlight
        :ui="{ container: 'p-4 sm:p-5 gap-y-5', header: 'mb-5' }"
      >
        <template #header>
          <img
            :src="project.image"
            :alt="`ภาพหน้าเว็บไซต์ ${project.name}`"
            width="1200"
            height="750"
            loading="lazy"
            class="aspect-16/10 w-full rounded-md object-cover object-top ring ring-default"
          />
        </template>
        <template #footer>
          <div class="flex items-center justify-between gap-3">
            <UBadge :label="project.type" :icon="projectTypeIcon[project.type]" variant="soft" />
            <UIcon name="i-lucide-arrow-up-right" class="size-4 text-muted" />
          </div>
        </template>
      </UPageCard>
    </UPageGrid>
  </UPageSection>
</template>

<script setup lang="ts">
import { projects, projectTypeIcon } from '~/data/profile'
</script>

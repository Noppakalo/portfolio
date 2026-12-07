<template>
  <UPageSection id="experience" headline="Experience" title="ประสบการณ์ทำงาน">
    <UTimeline
      :items="items"
      :default-value="0"
      size="lg"
      class="mx-auto w-full max-w-3xl"
      :ui="{ wrapper: 'pb-12 group-last:pb-0' }"
    />
  </UPageSection>
</template>

<script setup lang="ts">
import type { TimelineItem } from '@nuxt/ui'
import { jobs } from '~/data/profile'

const items: TimelineItem[] = jobs.map((job) => ({
  date: job.period,
  title: `${job.position} · ${job.company}`,
  description: job.description,
  icon: job.icon
}))
</script>

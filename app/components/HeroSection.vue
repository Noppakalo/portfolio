<template>
  <UPageHero
    id="about"
    :title="profile.name"
    :description="profile.summary"
    :links="links"
    orientation="horizontal"
    :ui="{
      title: 'whitespace-nowrap text-4xl sm:text-5xl xl:text-6xl',
      body: 'mt-8',
      footer: 'mt-8'
    }"
  >
    <template #top>
      <div
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 -z-10 mask-[linear-gradient(to_bottom,black,transparent_60%)] bg-[url(/hero-code.webp)] bg-cover bg-center opacity-5 blur-[2px] sm:mask-[linear-gradient(to_bottom,black_30%,transparent)] sm:opacity-8 dark:opacity-12 sm:dark:opacity-20"
      />
    </template>

    <template #headline>
      <UBadge :label="profile.role" variant="subtle" size="lg" />
    </template>

    <template #body>
      <ul class="flex flex-wrap items-center gap-3" aria-label="ช่องทางติดต่อ">
        <li v-for="contact in contacts" :key="contact.label">
          <UTooltip :text="`${contact.label}: ${contact.value}`">
            <UButton
              :to="contact.href"
              :target="contact.href.startsWith('http') ? '_blank' : undefined"
              :aria-label="`${contact.label}: ${contact.value}`"
              variant="outline"
              size="lg"
              square
              class="rounded-full p-2.5"
            >
              <UIcon :name="contact.icon" class="size-5" :class="contact.iconClass" />
            </UButton>
          </UTooltip>
        </li>
      </ul>
    </template>

    <img
      :src="profile.photo"
      :alt="`รูปโปรไฟล์ ${profile.name}`"
      width="750"
      height="1000"
      class="mx-auto aspect-3/4 w-full max-w-sm rounded-2xl object-cover ring ring-default"
    />
  </UPageHero>
</template>

<script setup lang="ts">
import type { ButtonProps } from '@nuxt/ui'
import { contacts, profile } from '~/data/profile'

const links: ButtonProps[] = [
  { label: 'ดูผลงาน', to: '#projects', trailingIcon: 'i-lucide-arrow-right' },
  { label: 'ดูประสบการณ์', to: '#experience', variant: 'outline' }
]
</script>

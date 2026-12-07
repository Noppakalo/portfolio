<template>
  <UPageSection id="skills" headline="Skills" title="ทักษะและเครื่องมือ">
    <div class="grid grid-cols-1 gap-4 mask-x-from-90%">
      <UCarousel
        v-for="(row, i) in rows"
        :key="`${i}-${reducedMotion}`"
        v-slot="{ item }"
        :items="row"
        loop
        drag-free
        :auto-scroll="reducedMotion ? false : autoScroll[i]"
        class="min-w-0"
        :ui="{ item: 'basis-auto ps-4', container: '-ms-4' }"
      >
        <div
          class="flex items-center gap-3 rounded-lg bg-elevated/50 py-3 ps-4 pe-5 whitespace-nowrap ring ring-default"
        >
          <UIcon
            :name="item.icon"
            class="size-8 shrink-0"
            :class="{ 'dark:hidden': item.darkIcon }"
          />
          <UIcon
            v-if="item.darkIcon"
            :name="item.darkIcon"
            class="hidden size-8 shrink-0 dark:inline-block"
          />
          <div>
            <p class="font-medium text-highlighted">{{ item.name }}</p>
            <p class="text-xs text-muted">{{ item.group }}</p>
          </div>
        </div>
      </UCarousel>
    </div>
  </UPageSection>
</template>

<script setup lang="ts">
import { skillGroups } from '~/data/profile'

const allSkills = skillGroups.flatMap((group) =>
  group.skills.map((skill) => ({ ...skill, group: group.title }))
)

// Two rows scrolling in opposite directions; split evenly so each row is wide enough to loop
const half = Math.ceil(allSkills.length / 2)
const rows = [allSkills.slice(0, half), allSkills.slice(half)]

// Stable objects: UCarousel re-inits its plugins whenever this prop changes identity
const autoScroll = (['forward', 'backward'] as const).map((direction) => ({
  speed: 0.6,
  direction,
  startDelay: 0,
  stopOnInteraction: false,
  stopOnMouseEnter: true
}))

// Respect users who opt out of motion
const reducedMotion = ref(false)
onMounted(() => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
  reducedMotion.value = mq.matches
  mq.addEventListener('change', (e) => (reducedMotion.value = e.matches))
})
</script>

// Thai glyphs carry stacked vowels/tone marks above and below the line,
// so Nuxt UI's Latin-tuned defaults (tracking-tight, tight leading) feel cramped.
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'zinc',
      neutral: 'zinc'
    },
    pageHero: {
      slots: {
        container: 'py-16 sm:py-20 lg:py-24',
        headline: 'mb-6',
        title: 'tracking-normal leading-[1.3]',
        description: 'text-base/7 sm:text-lg/8',
        body: 'mt-12'
      }
    },
    pageSection: {
      slots: {
        container: 'py-12 sm:py-14 lg:py-16 gap-8 sm:gap-10',
        headline: 'mb-4 text-sm uppercase tracking-[0.2em]',
        title: 'tracking-normal leading-[1.3]',
        description: 'leading-relaxed'
      }
    },
    pageGrid: {
      base: 'gap-6 lg:gap-8'
    },
    pageCard: {
      slots: {
        container: 'p-6 sm:p-8 gap-y-6',
        leading: 'mb-4',
        leadingIcon: 'size-6',
        title: 'text-lg leading-snug',
        description: 'mt-2 leading-relaxed'
      }
    },
    timeline: {
      slots: {
        date: 'text-sm/6',
        title: 'mt-1 text-base/7',
        description: 'mt-2 text-[15px]/7'
      }
    }
  }
})

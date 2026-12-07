export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts', '@nuxt/ui'],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2026-12-01',
  typescript: { strict: true },
  ui: {
    theme: {
      colors: ['primary', 'neutral'],
      defaultVariants: { color: 'neutral' }
    }
  },
  icon: {
    customCollections: [{ prefix: 'custom', dir: './app/assets/icons' }]
  },
  fonts: {
    families: [
      {
        name: 'K2D',
        provider: 'google',
        weights: [300, 400, 500, 600, 700],
        subsets: ['thai', 'latin', 'latin-ext']
      }
    ]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'th' }
    }
  }
})

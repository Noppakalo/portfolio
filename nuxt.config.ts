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
      htmlAttrs: { lang: 'th' },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
      ],
      meta: [
        { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#09090b', media: '(prefers-color-scheme: dark)' }
      ]
    }
  }
})

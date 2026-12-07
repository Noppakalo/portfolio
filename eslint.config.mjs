import withNuxt from './.nuxt/eslint.config.mjs'

// Prettier owns formatting; avoid conflicting stylistic rules
export default withNuxt({
  rules: {
    'vue/html-self-closing': 'off'
  }
})

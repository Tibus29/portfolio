import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
    rules: {
        // Les espaces insécables de la ponctuation française sont voulues dans les textes
        'no-irregular-whitespace': 'off',
        'vue/html-self-closing': ['error', { html: { component: 'always', normal: 'never', void: 'never' }, svg: 'always' }],
        'vue/multi-word-component-names': 'off',
        'vue/no-irregular-whitespace': ['error', { skipHTMLAttributeValues: true, skipHTMLTextContents: true, skipStrings: true, skipTemplates: true }]
    }
})

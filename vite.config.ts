import { defineConfig, type UserConfig } from 'vite-plus'

const config: UserConfig = defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  fmt: {
    semi: false,
    singleQuote: true,
  },
  lint: {
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    rules: { 'vite-plus/prefer-vite-plus-imports': 'error' },
    options: { typeAware: true, typeCheck: true },
  },
  pack: {
    entry: 'src/index.ts',
    format: 'esm',
    platform: 'neutral',
    dts: true,
  },
})

export default config

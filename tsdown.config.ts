import { defineConfig } from 'tsdown'

export default defineConfig({
  alias: {
    '@': 'src'
  },
  dts: {
    oxc: {
      stripInternal: true
    }
  },
  entry: 'src/index.ts',
  format: ['cjs', 'esm'],
  tsconfig: 'tsconfig/web.json'
})

import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    'storybook-dark-mode',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (config) => {
    return {
      ...config,
      server: {
        ...config.server,
        fs: {
          strict: false,
        },
      },
      optimizeDeps: {
        ...config.optimizeDeps,
        force: true,
        esbuildOptions: {
          ...config.optimizeDeps?.esbuildOptions,
          preserveSymlinks: true,
        },
      },
    }
  },
}

export default config

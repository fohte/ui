import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { createStorybookProject } from '@fohte/storybook-addon/vitest-plugin'
import { defineConfig } from 'vitest/config'

import {
  DESKTOP_VIEWPORT,
  MOBILE_VIEWPORT,
} from './.storybook/screenshot-viewport'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  test: {
    projects: [
      createStorybookProject({
        name: 'storybook-screenshot-ui',
        rootDir: dirname,
        viewport: DESKTOP_VIEWPORT,
        screenshotsSubdir: 'desktop',
        setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
<<<<<<< before updating
||||||| last update
export default defineConfig(
  createStorybookProject({
    name: 'storybook-screenshot-ui',
    rootDir: dirname,
    viewport: SCREENSHOT_VIEWPORT,
    screenshotsSubdir: 'desktop',
    setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
  }),
)
=======
        excludeTags: ['mobile-only'],
>>>>>>> after updating
      }),
      createStorybookProject({
        name: 'storybook-screenshot-ui-mobile',
        rootDir: dirname,
        viewport: MOBILE_VIEWPORT,
        screenshotsSubdir: 'mobile',
        setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
<<<<<<< before updating
||||||| last update
export default defineConfig(
  createStorybookProject({
    name: 'storybook-screenshot-ui',
    rootDir: dirname,
    viewport: SCREENSHOT_VIEWPORT,
    screenshotsSubdir: 'desktop',
    setupFiles: ['./.storybook/vitest.setup.screenshot.ts'],
  }),
)
=======
        excludeTags: ['desktop-only'],
>>>>>>> after updating
      }),
    ],
  },
})

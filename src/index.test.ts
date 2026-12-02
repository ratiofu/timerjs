import { expect, test } from 'vite-plus/test'

import Timer from './index'

test('tracks the time', async () => {
  const timer = new Timer()
  await new Promise((resolve) => setTimeout(resolve, 10))
  expect(timer.µs).toBeGreaterThan(5000)
})

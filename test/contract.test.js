import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { loadYaml } from '@nera-static/test-utils'
import { contractSuite } from '@nera-static/test-utils/theme'
import { CONTRACT } from './contract.js'
import { ROOT } from './variants.js'

contractSuite({ root: ROOT, ...CONTRACT })

describe('Contract: fonts', () => {
    it('sets headings in the body font', () => {
        const { font } = loadYaml(path.join(ROOT, 'config', 'theme.yaml')).tokens
        expect(font.heading).toBe(font.body)
    })
})

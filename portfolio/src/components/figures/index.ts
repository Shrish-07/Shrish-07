/* == Figure registry. Each flagship project can render one custom figure on
   its detail page. Implementations live beside this file. == */

import type { ComponentType } from 'react'
import OrbitFlow from './OrbitFlow'
import AmynaFlow from './AmynaFlow'
import CacheBench from './CacheBench'
import RiskGates from './RiskGates'
import FairnessPanel from './FairnessPanel'

export { OrbitPreview } from './OrbitFlow'
export { AmynaPreview } from './AmynaFlow'
export { CachePreview } from './CacheBench'
export { RiskPreview } from './RiskGates'

export const figureRegistry: Record<string, ComponentType> = {
  'orbit-flow': OrbitFlow,
  'amyna-flow': AmynaFlow,
  'cache-bench': CacheBench,
  'risk-gates': RiskGates,
  'fairness-panel': FairnessPanel,
}

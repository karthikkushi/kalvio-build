import { useState } from 'react'
import type { BusinessKey } from '../data/types'

/** What the owner has typed at the top of the page, shared with the story further down. */
export function useShop(start: BusinessKey | '' = '') {
  const [shop, setShop] = useState('')
  const [area, setArea] = useState('')
  const [biz, setBiz] = useState<BusinessKey | ''>(start)
  return { shop, setShop, area, setArea, biz, setBiz }
}

export type Shop = ReturnType<typeof useShop>

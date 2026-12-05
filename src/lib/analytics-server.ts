import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import { IS_PRODUCTION } from '@/lib/site'

/**
 * GA4 measurement ID, stored by the owner in site_content.ga4_measurement_id
 * (the existing admin setting). Returns '' outside production so preview and
 * local traffic never reach the production property.
 */
export const getGa4Id = cache(async (): Promise<string> => {
  if (!IS_PRODUCTION) return ''
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return ''
  try {
    const { data } = await createClient(url, key)
      .from('site_content')
      .select('value')
      .eq('key', 'ga4_measurement_id')
      .maybeSingle()
    const id = typeof data?.value === 'string' ? data.value.trim() : ''
    return /^G-[A-Z0-9]+$/.test(id) ? id : ''
  } catch {
    return ''
  }
})

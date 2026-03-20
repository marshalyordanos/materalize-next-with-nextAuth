'use client'

import { useSharedUserProfile } from '@/api-request/profile/useSharedUserProfile'

// Runs the profile fetch whenever the app loads in the browser.
// The hook itself stores the result in Redux.
export default function FetchSharedUserProfileOnLoad() {
  useSharedUserProfile()
  return null
}


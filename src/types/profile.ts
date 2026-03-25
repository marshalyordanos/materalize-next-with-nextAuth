export type SharedUserProfileTermPolicy = {
    termsOfService: boolean
    privacy: boolean
    marketing: boolean
    cookies: boolean
  }
  
  export type SharedUserProfileRole = {
    abilities: unknown[]
    id: string
    name: string
    description: string
    type: string
    createdAt: string
    createdBy: string | null
    updatedAt: string
    updatedBy: string | null
  }
  
  export type SharedUserProfileCountry = {
    id: string
    name: string
    alpha2Code: string
    alpha3Code: string
    phoneCode: string[]
    continent: string
    timezone: string
    createdAt: string
    createdBy: string | null
    updatedAt: string
    updatedBy: string | null
  }
  
  export type SharedUserProfileTwoFactor = {
    id: string
    userId: string
    enabled: boolean
    requiredSetup: boolean
    confirmedAt: string | null
    attempt: number
    createdAt: string
    createdBy: string | null
    updatedAt: string
    updatedBy: string | null
  }
  
  export type SharedUserProfileData = {
    termPolicy: SharedUserProfileTermPolicy
    photo: string | null
    id: string
    name: string
    username: string
    isVerified: boolean
    verifiedAt: string | null
    email: string
    roleId: string
    passwordExpired: string
    passwordCreated: string
    passwordAttempt: number
    signUpAt: string
    signUpFrom: string
    signUpWith: string
    status: string
    gender: string | null
    countryId: string
    lastLoginAt: string
    lastIPAddress: string
    lastLoginFrom: string
    lastLoginWith: string
    createdAt: string
    createdBy: string | null
    updatedAt: string
    updatedBy: string | null
    deletedAt: string | null
    deletedBy: string | null
    role: SharedUserProfileRole
    country: SharedUserProfileCountry
    twoFactor: SharedUserProfileTwoFactor
    mobileNumbers: string[]
  }
  
  /**
   * According to the example, the `metadata` property is NOT `_metadata`.
   */
  export type SharedUserProfileMetadata = {
    language: string
    timestamp: number
    timezone: string
    path: string
    version: string
    repoVersion: string
    requestId: string
    correlationId: string
  }
  
  export type SharedUserProfileResponse = {
    statusCode: number
    message: string
    metadata?: SharedUserProfileMetadata
    data?: SharedUserProfileData
  }
  
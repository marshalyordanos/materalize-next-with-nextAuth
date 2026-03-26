import { Country } from "./countries";

// Root response
export interface UsersResponse {
    statusCode: number;
    message: string;
    metadata: Metadata;
    data: UserType[];
  }
  // Root response
export interface UsersDetailsResponse {
  statusCode: number;
  message: string;
  metadata: Metadata;
  data: UserDetailsType;
}

  // Metadata
  export interface Metadata {
    language?: string;
    timestamp?: number;
    timezone: string;
    path?: string;
    version?: string;
    repoVersion?: string;
    requestId?: string;
    correlationId?: string;
    totalPage?: number;
    count?: number;
    page?: number;
    perPage?: number;
    hasNext?: boolean;
    hasPrevious?: boolean;
    type?: string;
  }
  
  export interface UserDetailsType {
    termPolicy: TermPolicy;
    photo: string | null;
    id: string;
    name: string;
    username: string;
    isVerified: boolean;
    verifiedAt: string | null;
    email: string;
    roleId: string;
  
    passwordExpired: string;
    passwordCreated: string;
    passwordAttempt: number;
  
    signUpAt: string;
    signUpFrom: string;
    signUpWith: string;
  
    status: UserStatus;
    gender: string | null;
  
    countryId: string;
  
    lastLoginAt: string | null;
    lastIPAddress: string | null;
    lastLoginFrom: string | null;
    lastLoginWith: string | null;
  
    createdAt: string;
    createdBy: string | null;
    updatedAt: string;
    updatedBy: string | null;
    deletedAt: string | null;
    deletedBy: string | null;
  
    role: Role;
    country: Country;
    twoFactor: TwoFactor;
    mobileNumbers: MobileNumber[];
  }

  // User
  export interface UserType {
    termPolicy: TermPolicy;
    photo: string | null;
    id: string;
    name: string;
    username: string;
    isVerified: boolean;
    verifiedAt: string | null;
    email: string;
    roleId: string;
    signUpAt: string;
    status: UserStatus;
    countryId: string;
    createdAt: string;
    createdBy: string | null;
    updatedAt: string;
    updatedBy: string | null;
    deletedAt: string | null;
    deletedBy: string | null;
    role: Role;
  }
  
  // Term Policy
  export interface TermPolicy {
    termsOfService: boolean;
    privacy: boolean;
    marketing: boolean;
    cookies: boolean;
  }
  
  // Role
  export interface Role {
    abilities: Ability[];
    id: string;
    name: string;
    description: string;
    type: RoleType;
    createdAt: string;
    createdBy: string | null;
    updatedAt: string;
    updatedBy: string | null;
  }
  
  // Ability
  export interface Ability {
    action: ActionType[];
    subject: string;
  }
  
  // Enums (optional but recommended)
  export type ActionType =
    | "manage"
    | "read"
    | "create"
    | "update"
    | "delete";
  
  export type RoleType =
    | "superAdmin"
    | "admin"
    | "user"
    | "iataAgent"
    | "corporateUser"
    | "salesAgent"
    | string;

    export interface CreateUserDto {
      email: string;
      roleId: string;
      name: string;
      countryId: string;
    }


    export interface UpdateUserStatusDto {
      id: string;
      status: "active" | "inactive";
    }

    export interface TwoFactor {
      id: string;
      userId: string;
      enabled: boolean;
      requiredSetup: boolean;
      confirmedAt: string | null;
      attempt: number;
      createdAt: string;
      createdBy: string | null;
      updatedAt: string;
      updatedBy: string | null;
    }

    export interface MobileNumber {
      // Not provided in response, keep flexible
      [key: string]: any;
    }
    export type UserStatus = "active" | "inactive" | "blocked" | string;

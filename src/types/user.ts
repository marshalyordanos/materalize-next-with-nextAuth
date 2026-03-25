// Root response
export interface UsersResponse {
    statusCode: number;
    message: string;
    metadata: Metadata;
    data: User[];
  }
  
  // Metadata
  export interface Metadata {
    language: string;
    timestamp: number;
    timezone: string;
    path: string;
    version: string;
    repoVersion: string;
    requestId: string;
    correlationId: string;
    totalPage: number;
    count: number;
    page: number;
    perPage: number;
    hasNext: boolean;
    hasPrevious: boolean;
    type: string;
  }
  
  // User
  export interface User {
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
    status: "active" | "inactive" | string;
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

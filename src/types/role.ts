import { MetaData } from "./common/commonResponse";

// Base Role type
export interface Role {
    _id: string;
    deleted: boolean;
    createdAt: string; // ISO date string
    updatedAt: string;
    name: string;
    isActive: boolean;
    type: RoleType;
    permissions: number;
  }
  
  // Enum for role types (better than plain string)
  export enum RoleType {
    ADMIN = "ADMIN",
    SALES_AGENT = "SALES_AGENT",
    SUB_ADMIN = "SUB_ADMIN",
    USER = "USER",
    SUPER_ADMIN = "SUPER_ADMIN",
  }
  
 
  
  // Full API response
  export interface GetRolesResponse {
    statusCode: number;
    message: string;
    _metadata: MetaData;
    data: Role[];
  }

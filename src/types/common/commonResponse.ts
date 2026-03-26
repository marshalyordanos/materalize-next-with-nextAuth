 // Pagination metadata
 export interface Pagination {
    filters: {
      isActive: boolean[];
    };
    availableSearch: string[];
    page: number;
    perPage: number;
    orderBy: string;
    orderDirection: "asc" | "desc";
    availableOrderBy: string[];
    availableOrderDirection: ("asc" | "desc")[];
    total: number;
    totalPage: number;
  }
  
  // Metadata wrapper
  export interface MetaData {
    language: string;
    timestamp: number;
    timezone: string;
    path: string;
    version: string;
    repoVersion: string;
    pagination: Pagination;
  }

  export interface ListParamsType {
  
  
    roleId?: string;
  
    countryId?: string;
  
    status?: string;
  
    perPage?: number;
  
    page?: number;
    search?: string;
  }

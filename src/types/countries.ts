export interface CountriesResponse {
    statusCode: number;
    message: string;
    metadata: Metadata;
    data: Country[];
  }
  
  // Reuse your existing Metadata interface if available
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
  
  export interface Country {
    id: string;
    name: string;
    alpha2Code: string;
    alpha3Code: string;
    phoneCode: string[];
    continent: string;
    timezone: string;
    createdAt: string;
    createdBy: string | null;
    updatedAt: string;
    updatedBy: string | null;
  }

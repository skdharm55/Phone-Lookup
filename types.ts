
export interface PhoneRecord {
  name?: string;
  [key: string]: any; 
}

export interface ApiResponse {
  data?: {
    data?: PhoneRecord[];
  };
  [key: string]: any;
}

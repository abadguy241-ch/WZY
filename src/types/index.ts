export interface User {
  user_id: string;
  student_id: string;
  gender: string;
  grade: string;
  major: string;
  contact: string;
  created_at: string;
}

export interface MicroMajor {
  major_id: string;
  college_name: string;
  major_name: string;
  director: string;
  introduction: string;
  objectives: string;
  courses: string[];
  target_audience: string;
  contact_person: string;
  contact_info: string;
  enrollment_channel: string;
  keywords: string[];
}

export interface College {
  college_id: string;
  college_name: string;
}

export interface MicroMajorListItem {
  major_id: string;
  major_name: string;
  director: string;
  keywords: string[];
}

export interface ApiResponse<T> {
  code: number;
  msg: string;
  data: T;
}

export interface RegisterRequest {
  student_id: string;
  gender: string;
  grade: string;
  major: string;
  contact: string;
}

export interface RegisterResponseData {
  token: string;
  user_id: string;
}

export interface MicroMajorListResponseData {
  total: number;
  list: MicroMajorListItem[];
}

export type ErrorCode =
  | 200
  | 40001
  | 40002
  | 40100
  | 40300
  | 40401
  | 50000
  | 50300;

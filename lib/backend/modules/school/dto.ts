import type { SchoolProfile } from "@/lib/backend/types";

export interface GetSchoolProfileDto {
  userId: string;
}

export interface UpdateSchoolProfileDto {
  userId: string;
  payload: Partial<SchoolProfile>;
}

export interface SubmitSchoolRegistrationDto {
  userId: string;
  payload: Partial<SchoolProfile>;
}

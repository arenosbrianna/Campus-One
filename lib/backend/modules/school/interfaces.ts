import type { SchoolProfile } from "@/lib/backend/types";
import type { GetSchoolProfileDto, SubmitSchoolRegistrationDto, UpdateSchoolProfileDto } from "./dto";

export interface SchoolRegistrationSubmission {
  message: string;
  school: SchoolProfile;
  next: string;
}

export interface SchoolServiceContract {
  getProfile(dto: GetSchoolProfileDto): Promise<SchoolProfile>;
  updateProfile(dto: UpdateSchoolProfileDto): Promise<SchoolProfile>;
  submitRegistration(dto: SubmitSchoolRegistrationDto): Promise<SchoolRegistrationSubmission>;
}

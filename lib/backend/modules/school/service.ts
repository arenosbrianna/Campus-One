import { getSchoolForUser, updateSchoolForUser } from "@/lib/backend/store";
import type { SchoolServiceContract } from "./interfaces";

export const schoolService: SchoolServiceContract = {
  getProfile({ userId }) {
    return getSchoolForUser(userId);
  },

  updateProfile({ userId, payload }) {
    return updateSchoolForUser(userId, payload);
  },

  async submitRegistration({ userId, payload }) {
    const school = await updateSchoolForUser(userId, {
      ...payload,
      status: "submitted",
      setupProgress: 80,
    });

    return {
      message: "School registration submitted for review.",
      school,
      next: `/dashboard?school=${school.targetSubdomain}`,
    };
  },
};

import {
  deleteBankAccount,
  getRegistrationSettings,
  updateRegistrationSettings,
  upsertBankAccount,
} from "@/lib/backend/store";
import type { RegistrationServiceContract } from "./interfaces";

export const registrationService: RegistrationServiceContract = {
  getSettings({ userId }) {
    return getRegistrationSettings(userId);
  },

  updateSettings({ userId, payload }) {
    return updateRegistrationSettings(userId, payload);
  },

  async listBankAccounts({ userId }) {
    const settings = await getRegistrationSettings(userId);
    return settings.bankAccounts;
  },

  createBankAccount({ userId, payload }) {
    return upsertBankAccount(userId, payload);
  },

  updateBankAccount({ userId, bankAccountId, payload }) {
    return upsertBankAccount(userId, { ...payload, id: bankAccountId });
  },

  deleteBankAccount({ userId, bankAccountId }) {
    return deleteBankAccount(userId, bankAccountId);
  },
};

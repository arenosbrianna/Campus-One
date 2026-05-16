import type { BankAccount, RegistrationSettings } from "@/lib/backend/types";

export interface GetRegistrationSettingsDto {
  userId: string;
}

export interface UpdateRegistrationSettingsDto {
  userId: string;
  payload: Partial<RegistrationSettings>;
}

export interface CreateBankAccountDto {
  userId: string;
  payload: Partial<BankAccount>;
}

export interface UpdateBankAccountDto {
  userId: string;
  bankAccountId: string;
  payload: Partial<BankAccount>;
}

export interface DeleteBankAccountDto {
  userId: string;
  bankAccountId: string;
}

import type { BankAccount, RegistrationSettings } from "@/lib/backend/types";
import type {
  CreateBankAccountDto,
  DeleteBankAccountDto,
  GetRegistrationSettingsDto,
  UpdateBankAccountDto,
  UpdateRegistrationSettingsDto,
} from "./dto";

export interface RegistrationServiceContract {
  getSettings(dto: GetRegistrationSettingsDto): Promise<RegistrationSettings>;
  updateSettings(dto: UpdateRegistrationSettingsDto): Promise<RegistrationSettings>;
  listBankAccounts(dto: GetRegistrationSettingsDto): Promise<BankAccount[]>;
  createBankAccount(dto: CreateBankAccountDto): Promise<BankAccount>;
  updateBankAccount(dto: UpdateBankAccountDto): Promise<BankAccount>;
  deleteBankAccount(dto: DeleteBankAccountDto): Promise<boolean>;
}

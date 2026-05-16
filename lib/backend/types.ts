export type User = {
  id: string;
  email: string;
  password: string;
  createdAt: string;
};

export type ResourceName =
  | "classes"
  | "subjects"
  | "students"
  | "employees"
  | "accounts"
  | "fees"
  | "salary"
  | "attendance";

export type BackendRecord = Record<string, string>;

export type SchoolProfile = {
  id: string;
  name: string;
  representative: string;
  email: string;
  contactNumber: string;
  schoolType: string;
  targetSubdomain: string;
  logoName: string;
  logoDataUrl: string;
  status: "draft" | "submitted" | "approved";
  setupProgress: number;
};

export type ActionLog = {
  id: string;
  label: string;
  module: string;
  createdAt: string;
};

export type FeeParticular = {
  id: string;
  label: string;
  prefixAmount: string;
};

export type BankAccount = {
  id: string;
  bankName: string;
  branchAddress: string;
  accountNumber: string;
  instructions: string;
  logoName: string;
};

export type GradeScale = {
  id: string;
  grade: string;
  percentFrom: string;
  percentUpto: string;
  status: string;
};

export type AccountSettings = {
  username: string;
  password: string;
  timezone: string;
  currency: string;
  symbol: string;
  subscription: string;
  expiry: string;
};

export type ThemeLanguageSettings = {
  theme: "light" | "dark";
  accentColor: string;
  language: string;
};

export type RegistrationSettings = {
  feeParticulars: FeeParticular[];
  bankAccounts: BankAccount[];
  rulesRegulations: string;
  gradeScales: GradeScale[];
  accountSettings: AccountSettings;
  themeLanguage: ThemeLanguageSettings;
};

export type CampusDb = {
  schools: Record<string, SchoolProfile>;
  registrationSettings: Record<string, RegistrationSettings>;
  users: User[];
  classes: BackendRecord[];
  subjects: BackendRecord[];
  students: BackendRecord[];
  employees: BackendRecord[];
  accounts: BackendRecord[];
  fees: BackendRecord[];
  salary: BackendRecord[];
  attendance: BackendRecord[];
  activities: string[];
  actionLogs: ActionLog[];
};

export const resourceNames: ResourceName[] = [
  "classes",
  "subjects",
  "students",
  "employees",
  "accounts",
  "fees",
  "salary",
  "attendance",
];

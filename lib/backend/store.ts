import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { seedDb } from "@/lib/backend/seed";
import type {
  ActionLog,
  BankAccount,
  BackendRecord,
  CampusDb,
  FeeParticular,
  GradeScale,
  RegistrationSettings,
  ResourceName,
  SchoolProfile,
  User,
} from "@/lib/backend/types";
import { resourceNames } from "@/lib/backend/types";

const dbPath = path.join(process.cwd(), "data", "campus-one-db.json");

const blankSchool = (userId: string): SchoolProfile => ({
  id: `school-${userId}`,
  name: "",
  representative: "",
  email: "",
  contactNumber: "",
  schoolType: "",
  targetSubdomain: "",
  logoName: "",
  logoDataUrl: "",
  status: "draft",
  setupProgress: 0,
});

const defaultRegistrationSettings = (): RegistrationSettings => ({
  feeParticulars: [
    { id: "fee-particular-1", label: "Tuition Fee", prefixAmount: "0" },
    { id: "fee-particular-2", label: "Miscellaneous Fee", prefixAmount: "0" },
    { id: "fee-particular-3", label: "Laboratory Fee", prefixAmount: "0" },
  ],
  bankAccounts: [],
  rulesRegulations: "",
  gradeScales: [
    { id: "grade-scale-1", grade: "A", percentFrom: "90", percentUpto: "100", status: "Active" },
    { id: "grade-scale-2", grade: "B", percentFrom: "80", percentUpto: "89", status: "Active" },
    { id: "grade-scale-3", grade: "C", percentFrom: "75", percentUpto: "79", status: "Active" },
  ],
  accountSettings: {
    username: "",
    password: "",
    timezone: "Asia/Manila",
    currency: "Philippine Peso",
    symbol: "PHP",
    subscription: "Draft",
    expiry: "",
  },
  themeLanguage: {
    theme: "light",
    accentColor: "#F59E0B",
    language: "English",
  },
});

async function ensureDb() {
  try {
    await readFile(dbPath, "utf8");
  } catch {
    await mkdir(path.dirname(dbPath), { recursive: true });
    await writeFile(dbPath, JSON.stringify(seedDb, null, 2));
  }
}

export async function readDb(): Promise<CampusDb> {
  await ensureDb();
  const content = await readFile(dbPath, "utf8");
  const db = JSON.parse(content) as CampusDb;
  if (!db.users) db.users = [];
  if (!db.schools) db.schools = {};
  if (!db.registrationSettings) db.registrationSettings = {};
  return db;
}

export async function writeDb(db: CampusDb) {
  await mkdir(path.dirname(dbPath), { recursive: true });
  await writeFile(dbPath, JSON.stringify(db, null, 2));
}

export function isResourceName(value: string): value is ResourceName {
  return resourceNames.includes(value as ResourceName);
}

export async function getSchoolForUser(userId: string): Promise<SchoolProfile> {
  const db = await readDb();
  const school = db.schools[userId] ?? blankSchool(userId);
  return { ...blankSchool(userId), ...school };
}

export async function updateSchoolForUser(userId: string, payload: Partial<SchoolProfile>): Promise<SchoolProfile> {
  const db = await readDb();
  const existing = { ...blankSchool(userId), ...db.schools[userId] };
  db.schools[userId] = { ...existing, ...payload, id: existing.id };
  db.activities = [`Updated institute profile`, ...db.activities].slice(0, 8);
  await writeDb(db);
  return db.schools[userId];
}

export async function getRegistrationSettings(userId: string): Promise<RegistrationSettings> {
  const db = await readDb();
  const settings = db.registrationSettings[userId] ?? defaultRegistrationSettings();
  db.registrationSettings[userId] = settings;
  await writeDb(db);
  return settings;
}

export async function updateRegistrationSettings(
  userId: string,
  payload: Partial<RegistrationSettings>,
): Promise<RegistrationSettings> {
  const db = await readDb();
  const existing = db.registrationSettings[userId] ?? defaultRegistrationSettings();
  const updated = {
    ...existing,
    ...payload,
    accountSettings: {
      ...existing.accountSettings,
      ...payload.accountSettings,
    },
    themeLanguage: {
      ...existing.themeLanguage,
      ...payload.themeLanguage,
    },
  };

  db.registrationSettings[userId] = updated;
  db.activities = [`Updated registration settings`, ...db.activities].slice(0, 8);
  await writeDb(db);
  return updated;
}

export async function upsertBankAccount(userId: string, payload: Partial<BankAccount>): Promise<BankAccount> {
  const db = await readDb();
  const existing = db.registrationSettings[userId] ?? defaultRegistrationSettings();
  const id = payload.id || `bank-${Date.now()}`;
  const account: BankAccount = {
    id,
    bankName: payload.bankName ?? "",
    branchAddress: payload.branchAddress ?? "",
    accountNumber: payload.accountNumber ?? "",
    instructions: payload.instructions ?? "",
    logoName: payload.logoName ?? "",
  };
  const currentIndex = existing.bankAccounts.findIndex((bank) => bank.id === id);

  existing.bankAccounts =
    currentIndex >= 0
      ? existing.bankAccounts.map((bank) => (bank.id === id ? account : bank))
      : [account, ...existing.bankAccounts];

  db.registrationSettings[userId] = existing;
  db.activities = [`Saved bank account ${account.bankName || account.id}`, ...db.activities].slice(0, 8);
  await writeDb(db);
  return account;
}

export async function deleteBankAccount(userId: string, id: string): Promise<boolean> {
  const db = await readDb();
  const existing = db.registrationSettings[userId] ?? defaultRegistrationSettings();
  const next = existing.bankAccounts.filter((bank) => bank.id !== id);

  if (next.length === existing.bankAccounts.length) {
    return false;
  }

  existing.bankAccounts = next;
  db.registrationSettings[userId] = existing;
  db.activities = [`Deleted bank account ${id}`, ...db.activities].slice(0, 8);
  await writeDb(db);
  return true;
}

export async function updateFeeParticulars(userId: string, feeParticulars: FeeParticular[]) {
  return updateRegistrationSettings(userId, { feeParticulars });
}

export async function updateGradeScales(userId: string, gradeScales: GradeScale[]) {
  return updateRegistrationSettings(userId, { gradeScales });
}

export async function dashboardSummary() {
  const db = await readDb();
  return {
    totals: {
      classes: db.classes.length,
      subjects: db.subjects.length,
      students: db.students.length,
      employees: db.employees.length,
      accounts: db.accounts.length,
      fees: db.fees.length,
      salary: db.salary.length,
      attendance: db.attendance.length,
    },
    activities: db.activities,
    actionLogs: db.actionLogs,
  };
}

export async function listResource(resource: ResourceName, search?: string) {
  const db = await readDb();
  const rows = db[resource];
  const normalizedSearch = search?.trim().toLowerCase();

  if (!normalizedSearch) {
    return rows;
  }

  return rows.filter((row) =>
    Object.values(row).some((value) => value.toLowerCase().includes(normalizedSearch)),
  );
}

export async function createResource(resource: ResourceName, payload: BackendRecord) {
  const db = await readDb();
  const record = {
    id: payload.id || `${resource}-${Date.now()}`,
    ...payload,
  };

  db[resource] = [record, ...db[resource]];
  db.activities = [`Created ${resource} record ${record.id}`, ...db.activities].slice(0, 8);
  await writeDb(db);

  return record;
}

export async function updateResource(resource: ResourceName, id: string, payload: BackendRecord) {
  const db = await readDb();
  const index = db[resource].findIndex((row) => row.id === id);

  if (index === -1) {
    return null;
  }

  const updated = { ...db[resource][index], ...payload, id };
  db[resource][index] = updated;
  db.activities = [`Updated ${resource} record ${id}`, ...db.activities].slice(0, 8);
  await writeDb(db);

  return updated;
}

export async function deleteResource(resource: ResourceName, id: string) {
  const db = await readDb();
  const currentCount = db[resource].length;
  db[resource] = db[resource].filter((row) => row.id !== id);

  if (db[resource].length === currentCount) {
    return false;
  }

  db.activities = [`Deleted ${resource} record ${id}`, ...db.activities].slice(0, 8);
  await writeDb(db);
  return true;
}

export async function logAction(module: string, label: string) {
  const db = await readDb();
  const action: ActionLog = {
    id: `action-${Date.now()}`,
    label,
    module,
    createdAt: new Date().toISOString(),
  };

  db.actionLogs = [action, ...db.actionLogs].slice(0, 20);
  db.activities = [`${label} clicked in ${module}`, ...db.activities].slice(0, 8);
  await writeDb(db);

  return action;
}

export async function findUser(email: string): Promise<User | null> {
  const db = await readDb();
  return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function createUser(email: string, password: string): Promise<User> {
  const db = await readDb();
  const user: User = {
    id: `user-${Date.now()}`,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  db.users = [user, ...db.users];
  await writeDb(db);
  return user;
}

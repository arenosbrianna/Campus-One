"use client";

import { FormEvent, type Dispatch, type ReactNode, type SetStateAction, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building,
  Eye,
  Plus,
  Save,
  Shield,
  Trash2,
  UserCog,
} from "lucide-react";
import type {
  AccountSettings,
  BankAccount,
  FeeParticular,
  GradeScale,
  RegistrationSettings,
  SchoolProfile,
  ThemeLanguageSettings,
} from "@/lib/backend/types";
import { cn } from "@/lib/utils";

const initialSchool: SchoolProfile = {
  id: "school-demo",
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
};

const initialSettings: RegistrationSettings = {
  feeParticulars: [],
  bankAccounts: [],
  rulesRegulations: "",
  gradeScales: [],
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
};

const schoolFields = [
  { key: "name", label: "Institute Name" },
  { key: "representative", label: "Representative" },
  { key: "email", label: "Official Email" },
  { key: "contactNumber", label: "Contact Number" },
  { key: "schoolType", label: "School Type" },
  { key: "targetSubdomain", label: "Target Subdomain" },
] as const;

type SchoolFieldKey = (typeof schoolFields)[number]["key"];

function makeFeeParticular(): FeeParticular {
  return { id: `fee-particular-${Date.now()}`, label: "", prefixAmount: "" };
}

function makeGradeScale(): GradeScale {
  return { id: `grade-scale-${Date.now()}`, grade: "", percentFrom: "", percentUpto: "", status: "Active" };
}

function makeBankAccount(): BankAccount {
  return { id: "", bankName: "", branchAddress: "", accountNumber: "", instructions: "", logoName: "" };
}

export function RegistrationWorkspace() {
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab") || "institute-profile";
  const [school, setSchool] = useState<SchoolProfile>(initialSchool);
  const [settings, setSettings] = useState<RegistrationSettings>(initialSettings);
  const [message, setMessage] = useState("Loading registration details...");
  const [loaded, setLoaded] = useState(false);

  async function loadWorkspace() {
    const [schoolResponse, settingsResponse] = await Promise.all([fetch("/api/school"), fetch("/api/settings")]);

    if (schoolResponse.ok) {
      setSchool((await schoolResponse.json()) as SchoolProfile);
    }

    if (settingsResponse.ok) {
      setSettings((await settingsResponse.json()) as RegistrationSettings);
    }

    setMessage("Registration details loaded");
    setLoaded(true);
  }

  async function saveSettings(payload: Partial<RegistrationSettings>, successMessage: string) {
    setMessage("Saving changes...");
    const response = await fetch("/api/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      setMessage("Unable to save changes");
      return;
    }

    setSettings((await response.json()) as RegistrationSettings);
    setMessage(successMessage);
  }

  useEffect(() => {
    void Promise.all([fetch("/api/school"), fetch("/api/settings")]).then(async ([schoolResponse, settingsResponse]) => {
      if (schoolResponse.ok) {
        setSchool((await schoolResponse.json()) as SchoolProfile);
      }

      if (settingsResponse.ok) {
        setSettings((await settingsResponse.json()) as RegistrationSettings);
      }

      setMessage("Registration details loaded");
      setLoaded(true);
    });
  }, []);

  if (!loaded) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <PanelHeader eyebrow="Registration" title="Loading Workspace" message={message} />
      </div>
    );
  }

  switch (activeTab) {
    case "institute-profile":
      return <InstituteProfileForm school={school} setSchool={setSchool} message={message} setMessage={setMessage} />;
    case "fees-particulars":
      return (
        <FeesParticularsView
          feeParticulars={settings.feeParticulars}
          message={message}
          onSave={(feeParticulars) => saveSettings({ feeParticulars }, "Fee particulars saved")}
        />
      );
    case "accounts-fees-invoice":
      return (
        <AccountsFeesInvoiceView
          bankAccounts={settings.bankAccounts}
          message={message}
          setMessage={setMessage}
          refresh={loadWorkspace}
        />
      );
    case "rules-regulations":
      return (
        <RulesRegulationsView
          message={message}
          rulesRegulations={settings.rulesRegulations}
          onSave={(rulesRegulations) => saveSettings({ rulesRegulations }, "Rules and regulations saved")}
        />
      );
    case "marks-grading":
      return (
        <MarksGradingView
          gradeScales={settings.gradeScales}
          message={message}
          onSave={(gradeScales) => saveSettings({ gradeScales }, "Grading rules saved")}
        />
      );
    case "theme-language":
      return (
        <ThemeLanguageView
          message={message}
          settings={settings.themeLanguage}
          onSave={(themeLanguage) => saveSettings({ themeLanguage }, "Theme and language saved")}
        />
      );
    case "account-settings":
      return (
        <AccountSettingsView
          message={message}
          settings={settings.accountSettings}
          onSave={(accountSettings) => saveSettings({ accountSettings }, "Account settings saved")}
        />
      );
    default:
      return null;
  }
}

function InstituteProfileForm({
  school,
  setSchool,
  message,
  setMessage,
}: {
  school: SchoolProfile;
  setSchool: Dispatch<SetStateAction<SchoolProfile>>;
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
}) {
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Saving registration details...");
    const response = await fetch("/api/school", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(school),
    });

    if (!response.ok) {
      setMessage("Unable to save registration details");
      return;
    }

    setSchool((await response.json()) as SchoolProfile);
    setMessage("Registration details saved");
  }

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" onSubmit={handleSubmit}>
      <PanelHeader eyebrow="General Settings" title="Update Profile" message={message} />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="md:col-span-2 flex items-center gap-6 p-6 rounded-2xl bg-gray-50 border border-gray-200">
          <div className="w-24 h-24 overflow-hidden rounded-2xl bg-primary/10 border-2 border-dashed border-primary/20 flex items-center justify-center">
            {school.logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="Institute logo" className="h-full w-full object-cover" src={school.logoDataUrl} />
            ) : (
              <Building className="w-10 h-10 text-primary/40" />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold text-gray-900 uppercase tracking-widest mb-2">Institute Logo</p>
            <label className="inline-flex cursor-pointer items-center rounded-lg bg-primary px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white">
              Change Logo
              <input
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;

                  const reader = new FileReader();
                  reader.onload = () => {
                    setSchool((current) => ({
                      ...current,
                      logoName: file.name,
                      logoDataUrl: String(reader.result ?? ""),
                    }));
                  };
                  reader.readAsDataURL(file);
                }}
                type="file"
              />
            </label>
            {school.logoName ? <p className="mt-2 text-xs font-semibold text-gray-500">{school.logoName}</p> : null}
          </div>
        </div>
        {schoolFields.map((field) => (
          <TextInput
            key={field.key}
            label={field.label}
            value={school[field.key]}
            onChange={(value) => setSchool((current) => ({ ...current, [field.key as SchoolFieldKey]: value }))}
          />
        ))}
      </div>
      <PanelActions message={message} submitLabel="Update Profile" />
    </form>
  );
}

function FeesParticularsView({
  feeParticulars,
  message,
  onSave,
}: {
  feeParticulars: FeeParticular[];
  message: string;
  onSave: (rows: FeeParticular[]) => void;
}) {
  const [rows, setRows] = useState<FeeParticular[]>(feeParticulars.length ? feeParticulars : [makeFeeParticular()]);

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" onSubmit={(event) => {
      event.preventDefault();
      onSave(rows);
    }}>
      <PanelHeader eyebrow="Settings" title="Change Fee Particulars" message={message} />
      <div className="mt-10 space-y-4">
        {rows.map((row) => (
          <div key={row.id} className="grid grid-cols-1 md:grid-cols-[1fr_180px_40px] gap-4 items-end">
            <TextInput
              label="Particular Label"
              value={row.label}
              onChange={(value) => setRows((current) => current.map((item) => (item.id === row.id ? { ...item, label: value } : item)))}
            />
            <TextInput
              label="Prefix Amount"
              value={row.prefixAmount}
              onChange={(value) => setRows((current) => current.map((item) => (item.id === row.id ? { ...item, prefixAmount: value } : item)))}
            />
            <IconButton label="Remove fee particular" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}>
              <Trash2 className="w-4 h-4" />
            </IconButton>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-8">
        <button
          className="rounded-xl border border-primary/20 bg-primary/10 px-5 py-3 text-xs font-bold uppercase tracking-widest text-primary"
          onClick={() => setRows((current) => [...current, makeFeeParticular()])}
          type="button"
        >
          Add Particular
        </button>
        <button className="rounded-xl bg-primary px-8 py-3.5 text-[13px] font-black uppercase tracking-widest text-white" type="submit">
          Save Changes
        </button>
      </div>
    </form>
  );
}

function AccountsFeesInvoiceView({
  bankAccounts,
  message,
  setMessage,
  refresh,
}: {
  bankAccounts: BankAccount[];
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  refresh: () => Promise<void>;
}) {
  const [bank, setBank] = useState<BankAccount>(makeBankAccount());

  async function saveBank(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(bank.id ? "Updating bank account..." : "Adding bank account...");
    const response = await fetch(bank.id ? `/api/settings/banks/${bank.id}` : "/api/settings/banks", {
      method: bank.id ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bank),
    });

    if (!response.ok) {
      setMessage("Unable to save bank account");
      return;
    }

    setBank(makeBankAccount());
    await refresh();
    setMessage("Bank account saved");
  }

  async function deleteBank(id: string) {
    setMessage("Deleting bank account...");
    const response = await fetch(`/api/settings/banks/${id}`, { method: "DELETE" });

    if (!response.ok) {
      setMessage("Unable to delete bank account");
      return;
    }

    await refresh();
    setMessage("Bank account deleted");
  }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.5fr] gap-8">
      <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm h-fit" onSubmit={saveBank}>
        <PanelHeader eyebrow="Invoice" title={bank.id ? "Edit Bank" : "Add New Bank"} message={message} />
        <div className="mt-8 space-y-6">
          <TextInput label="Bank Name" value={bank.bankName} onChange={(value) => setBank((current) => ({ ...current, bankName: value }))} />
          <TextInput label="Bank/Branch Address" value={bank.branchAddress} onChange={(value) => setBank((current) => ({ ...current, branchAddress: value }))} />
          <TextInput label="Account Number" value={bank.accountNumber} onChange={(value) => setBank((current) => ({ ...current, accountNumber: value }))} />
          <TextInput label="Logo File Name" value={bank.logoName} onChange={(value) => setBank((current) => ({ ...current, logoName: value }))} />
          <label className="block">
            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Instructions</span>
            <textarea
              className="mt-2 h-32 w-full rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-900 outline-none focus:border-[#F59E0B]"
              onChange={(event) => setBank((current) => ({ ...current, instructions: event.target.value }))}
              value={bank.instructions}
            />
          </label>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-sm font-black uppercase tracking-widest text-white" type="submit">
            <Plus className="w-4 h-4" /> {bank.id ? "Update Bank" : "Add Bank"}
          </button>
        </div>
      </form>

      <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm h-fit">
        <div className="p-6 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 uppercase text-[11px] tracking-widest">Active Bank Accounts</h3>
          <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{bankAccounts.length} total</span>
        </div>
        <table className="w-full text-left text-[13px]">
          <thead className="bg-primary text-white text-[10px] font-black uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Bank Name</th>
              <th className="px-6 py-4">Logo</th>
              <th className="px-6 py-4">Account No.</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bankAccounts.length ? (
              bankAccounts.map((account) => (
                <tr key={account.id}>
                  <td className="px-6 py-4 font-bold text-gray-900">{account.bankName}</td>
                  <td className="px-6 py-4 text-gray-500">{account.logoName || "No logo"}</td>
                  <td className="px-6 py-4 text-gray-900">{account.accountNumber}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-4">
                      <button className="text-[12px] font-bold text-primary hover:underline" onClick={() => setBank(account)} type="button">Edit</button>
                      <button className="text-[12px] font-bold text-red-500 hover:underline" onClick={() => deleteBank(account.id)} type="button">Delete</button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="bg-gray-50">
                <td className="px-6 py-20 text-center text-gray-500 uppercase font-bold tracking-widest opacity-50" colSpan={4}>
                  No bank accounts yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RulesRegulationsView({
  rulesRegulations,
  message,
  onSave,
}: {
  rulesRegulations: string;
  message: string;
  onSave: (value: string) => void;
}) {
  const [value, setValue] = useState(rulesRegulations);

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" onSubmit={(event) => {
      event.preventDefault();
      onSave(value);
    }}>
      <PanelHeader eyebrow="Policy" title="Institute Rules & Regulations" message={message} />
      <textarea
        className="mt-8 h-96 w-full resize-none rounded-2xl border border-gray-200 bg-white p-8 text-base font-medium text-gray-700 outline-none focus:border-[#F59E0B]"
        onChange={(event) => setValue(event.target.value)}
        placeholder="Type institute rules and regulations here..."
        value={value}
      />
      <PanelActions message={message} submitLabel="Save Changes" />
    </form>
  );
}

function MarksGradingView({
  gradeScales,
  message,
  onSave,
}: {
  gradeScales: GradeScale[];
  message: string;
  onSave: (rows: GradeScale[]) => void;
}) {
  const [rows, setRows] = useState<GradeScale[]>(gradeScales.length ? gradeScales : [makeGradeScale()]);

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" onSubmit={(event) => {
      event.preventDefault();
      onSave(rows);
    }}>
      <PanelHeader eyebrow="Academics" title="Customize Grading" message={message} />
      <div className="mt-10 space-y-5">
        {rows.map((row) => (
          <div key={row.id} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1fr_1fr_40px] gap-4 items-end">
            {[
              ["grade", "Grade"],
              ["percentFrom", "% From"],
              ["percentUpto", "% Upto"],
              ["status", "Status"],
            ].map(([key, label]) => (
              <TextInput
                key={key}
                label={label}
                value={row[key as keyof GradeScale]}
                onChange={(value) => setRows((current) => current.map((item) => (item.id === row.id ? { ...item, [key]: value } : item)))}
              />
            ))}
            <IconButton label="Remove grade scale" onClick={() => setRows((current) => current.filter((item) => item.id !== row.id))}>
              <Trash2 className="w-4 h-4" />
            </IconButton>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between border-t border-gray-200 pt-8">
        <button className="rounded-xl border border-primary/20 bg-primary/10 px-5 py-3 text-xs font-bold uppercase tracking-widest text-primary" onClick={() => setRows((current) => [...current, makeGradeScale()])} type="button">
          Add More Option
        </button>
        <button className="rounded-xl bg-primary px-8 py-3.5 text-[13px] font-black uppercase tracking-widest text-white" type="submit">
          Save Changes
        </button>
      </div>
    </form>
  );
}

function ThemeLanguageView({
  settings,
  message,
  onSave,
}: {
  settings: ThemeLanguageSettings;
  message: string;
  onSave: (settings: ThemeLanguageSettings) => void;
}) {
  const [form, setForm] = useState<ThemeLanguageSettings>(settings);

  return (
    <form className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm" onSubmit={(event) => {
      event.preventDefault();
      onSave(form);
    }}>
      <PanelHeader eyebrow="Experience" title="Theme & Language" message={message} />
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        <SelectInput label="Theme" value={form.theme} options={["light", "dark"]} onChange={(value) => setForm((current) => ({ ...current, theme: value as ThemeLanguageSettings["theme"] }))} />
        <TextInput label="Accent Color" value={form.accentColor} onChange={(value) => setForm((current) => ({ ...current, accentColor: value }))} />
        <SelectInput label="Language" value={form.language} options={["English", "Filipino"]} onChange={(value) => setForm((current) => ({ ...current, language: value }))} />
      </div>
      <PanelActions message={message} submitLabel="Save Changes" />
    </form>
  );
}

function AccountSettingsView({
  settings,
  message,
  onSave,
}: {
  settings: AccountSettings;
  message: string;
  onSave: (settings: AccountSettings) => void;
}) {
  const [form, setForm] = useState<AccountSettings>(settings);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-8">
      <form className="rounded-2xl border border-gray-200 bg-white p-10 shadow-sm" onSubmit={(event) => {
        event.preventDefault();
        onSave(form);
      }}>
        <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6 mb-10 flex items-center gap-4">
          <UserCog className="w-6 h-6 text-primary" />
          <h2 className="text-xl font-black text-gray-900 tracking-tight uppercase">Account Settings</h2>
        </div>
        <div className="grid grid-cols-1 gap-6">
          <TextInput label="Username" value={form.username} onChange={(value) => setForm((current) => ({ ...current, username: value }))} />
          <TextInput label="Password" type="password" value={form.password} onChange={(value) => setForm((current) => ({ ...current, password: value }))} />
          <SelectInput label="Timezone" value={form.timezone} options={["Asia/Manila", "UTC", "America/Los_Angeles"]} onChange={(value) => setForm((current) => ({ ...current, timezone: value }))} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SelectInput label="Currency" value={form.currency} options={["Philippine Peso", "US Dollar"]} onChange={(value) => setForm((current) => ({ ...current, currency: value }))} />
            <TextInput label="Symbol" value={form.symbol} onChange={(value) => setForm((current) => ({ ...current, symbol: value }))} />
          </div>
        </div>
        <PanelActions message={message} submitLabel="Update Settings" />
      </form>
      <div className="rounded-2xl border border-gray-200 bg-white p-10 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="text-2xl font-black text-gray-900 tracking-tight uppercase">Account Details</h3>
        </div>
        {[
          { label: "Username", value: form.username || "-" },
          { label: "Password", value: form.password ? "••••••••" : "-", isPassword: true },
          { label: "Subscription", value: form.subscription || "Draft", isBadge: true },
          { label: "Expiry", value: form.expiry || "-" },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between border-b border-gray-200 py-4">
            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">{item.label}</span>
            <div className="flex items-center gap-2">
              <span className={cn("text-sm font-bold", item.isBadge ? "bg-green-500/10 text-green-600 px-3 py-1 rounded-lg border border-green-500/20 text-[10px]" : "text-gray-900")}>{item.value}</span>
              {item.isPassword && <Eye className="w-3.5 h-3.5 text-gray-500 opacity-50" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PanelHeader({ eyebrow, title, message }: { eyebrow: string; title: string; message: string }) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-black text-gray-900 tracking-tight uppercase">{title}</h2>
      <p className="mt-2 text-[11px] font-bold text-gray-500 uppercase tracking-widest">{message}</p>
    </div>
  );
}

function PanelActions({ message, submitLabel }: { message: string; submitLabel: string }) {
  return (
    <div className="mt-10 pt-8 border-t border-gray-200 flex items-center justify-between">
      <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest italic">{message}</p>
      <button className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-[13px] font-black text-white hover:scale-[1.02] transition-all active:scale-[0.98] shadow-xl shadow-primary/20 uppercase tracking-widest" type="submit">
        <Save className="w-4 h-4" /> {submitLabel}
      </button>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest px-1">{label}</span>
      <input
        className="mt-2 h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition focus:border-[#F59E0B] focus:ring-4 focus:ring-primary/10"
        onChange={(event) => onChange(event.target.value)}
        type={type}
        value={value}
      />
    </label>
  );
}

function SelectInput({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest px-1">{label}</span>
      <select
        className="mt-2 h-12 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm text-gray-900 outline-none transition focus:border-[#F59E0B] focus:ring-4 focus:ring-primary/10"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function IconButton({ children, label, onClick }: { children: ReactNode; label: string; onClick: () => void }) {
  return (
    <button
      aria-label={label}
      className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 text-red-500 transition hover:bg-red-50"
      onClick={onClick}
      title={label}
      type="button"
    >
      {children}
    </button>
  );
}

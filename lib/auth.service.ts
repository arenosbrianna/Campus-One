import { supabase } from '@/lib/supabase';

export type UserRole =
  | 'applicant'
  | 'student'
  | 'professor'
  | 'alumni'
  | 'student_admin'
  | 'applicant_admin'
  | 'alumni_admin'
  | 'super_admin';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  name?: string;
}

export interface LoginResponse {
  success: boolean;
  user?: AuthUser;
  error?: string;
}

async function detectUserRole(email: string): Promise<UserRole | null> {
  const { data: admin } = await supabase
    .from('admin_users')
    .select('id, role')
    .eq('email', email)
    .maybeSingle();

  if (admin) {
    const roleMap: Record<string, UserRole> = {
      student_admin:   'student_admin',
      applicant_admin: 'applicant_admin',
      alumni_admin:    'alumni_admin',
      super_admin:     'super_admin',
      admin:           'applicant_admin',
    };
    return roleMap[admin.role] ?? 'applicant_admin';
  }

  const { data: student } = await supabase
    .from('student_accounts')
    .select('id')
    .eq('email', email)
    .maybeSingle();
  if (student) return 'student';

  const { data: professor } = await supabase
    .from('professor_users')
    .select('id')
    .eq('email', email)
    .maybeSingle();
  if (professor) return 'professor';

  const { data: alumni } = await supabase
    .from('alumni')
    .select('id')
    .eq('email', email)
    .maybeSingle();
  if (alumni) return 'alumni';

  return null;
}

export async function loginWithSupabase(email: string, password: string): Promise<LoginResponse> {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { success: false, error: error.message };
    if (!data.user) return { success: false, error: 'Login failed.' };

    const role = await detectUserRole(email);
    if (!role) return { success: false, error: 'No account found with this email.' };

    const authUser: AuthUser = { id: data.user.id, email: data.user.email ?? email, role };

    if (typeof window !== 'undefined') {
      sessionStorage.setItem('auth_user', JSON.stringify(authUser));
    }

    return { success: true, user: authUser };
  } catch {
    return { success: false, error: 'An error occurred during login.' };
  }
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  const json = sessionStorage.getItem('auth_user');
  if (!json) return null;
  try { return JSON.parse(json) as AuthUser; } catch { return null; }
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('auth_user');
    supabase.auth.signOut();
    window.location.href = '/';
  }
}

export function getRedirectPath(role: UserRole): string {
  const paths: Record<UserRole, string> = {
    student_admin:   '/admin/student',
    applicant_admin: '/admin/student',
    alumni_admin:    '/admin/student',
    super_admin:     '/admin/student',
    student:         '/dashboard',
    professor:       '/dashboard',
    alumni:          '/dashboard',
    applicant:       '/dashboard',
  };
  return paths[role] ?? '/dashboard';
}

export function isAdmin(role: UserRole): boolean {
  return ['student_admin', 'applicant_admin', 'alumni_admin', 'super_admin'].includes(role);
}

export type MockUser = {
  id: number;
  email: string;
  password: string;
  name: string;
  role: string;
  avatar: string;
  isNew?: boolean;
  firm?: string;
};

export const MOCK_USERS: MockUser[] = [
  {
    id: 1,
    email: 'sarah@hargrove.com',
    password: 'demo123',
    name: 'Sarah Mitchell',
    role: 'Senior Attorney',
    avatar: 'SM',
    firm: 'Hargrove & Mercer LLP',
  },
  {
    id: 2,
    email: 'james@hargrove.com',
    password: 'admin123',
    name: 'James Hargrove',
    role: 'Managing Partner',
    avatar: 'JH',
    firm: 'Hargrove & Mercer LLP',
  },
  {
    id: 3,
    email: 'demo@lexdraft.ai',
    password: 'lexdraft',
    name: 'Alex Rivera',
    role: 'Associate Attorney',
    avatar: 'AR',
    firm: 'Hargrove & Mercer LLP',
  },
];

export type SessionUser = Omit<MockUser, 'password'>;

export function getUser(): SessionUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = localStorage.getItem('lex_session');
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function loginUser(email: string, password: string): SessionUser | null {
  const user = MOCK_USERS.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return null;
  const { password: _, ...session } = user;
  localStorage.setItem('lex_session', JSON.stringify(session));
  return session;
}

export function signupUser(
  name: string,
  email: string,
  _password: string,
  role: string,
  firm: string
): SessionUser {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
  const session: SessionUser = {
    id: Date.now(),
    name,
    email,
    role,
    avatar: initials,
    isNew: true,
    firm: firm || 'Hargrove & Mercer LLP',
  };
  localStorage.setItem('lex_session', JSON.stringify(session));
  return session;
}

export function logoutUser() {
  localStorage.removeItem('lex_session');
}

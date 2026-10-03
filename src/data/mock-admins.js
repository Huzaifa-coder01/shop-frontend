// Mock admin accounts (POST /admin/auth/login). Never ship real credentials in client code —
// this file only exists until the backend auth endpoint is available.

export const MOCK_ADMINS = [
  {
    id: 'adm-001',
    name: 'Store Owner',
    email: 'admin@newinsaf.pk',
    password: 'Insaf@2026',
    role: 'Owner',
  },
  {
    id: 'adm-002',
    name: 'Sales Manager',
    email: 'manager@newinsaf.pk',
    password: 'Manager@2026',
    role: 'Manager',
  },
];

export const DEMO_ADMIN_CREDENTIALS = { email: MOCK_ADMINS[0].email, password: MOCK_ADMINS[0].password };

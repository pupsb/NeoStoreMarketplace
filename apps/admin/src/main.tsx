import { User } from '@topnotch/shared-types';
import { DESIGN_TOKENS } from '@topnotch/ui';

const adminUser: User = {
  id: '2',
  email: 'admin@topnotch.com',
  role: 'admin',
};

console.log(`[Admin] Bootstrap initiated...`);
console.log(`[Admin] Primary color: ${DESIGN_TOKENS.colors.primary}`);
console.log(`[Admin] Email: ${adminUser.email}`);

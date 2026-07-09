import { User } from '@topnotch/shared-types';
import { formatCurrency } from '@topnotch/shared-utils';

const dummyUser: User = {
  id: '1',
  email: 'admin@topnotch.com',
  role: 'admin',
};

console.log(`[Backend] Bootstrap initiated...`);
console.log(`[Backend] User role: ${dummyUser.role}`);
console.log(`[Backend] System format check: ${formatCurrency(1250)}`);

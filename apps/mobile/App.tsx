import { User } from '@topnotch/shared-types';
import { DESIGN_TOKENS } from '@topnotch/ui';

const mobileUser: User = {
  id: '3',
  email: 'customer@topnotch.com',
  role: 'customer',
};

console.log(`[Mobile] Bootstrap initiated...`);
console.log(`[Mobile] Theme Primary: ${DESIGN_TOKENS.colors.primary}`);
console.log(`[Mobile] User: ${mobileUser.email}`);

import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';
import { DiyCode } from './diy-code';
import { DiyTextInput } from './diy-text-input';

export const DiyCouponCodeInput = () => <div className="flex gap-2"><DiyTextInput placeholder="Promo DiyCode" className="flex-1" /><DiyButton variant="secondary">Apply</DiyButton></div>;

// Community & Content
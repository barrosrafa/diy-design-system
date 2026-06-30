import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyAmountInput = (props: any) => <DiyTextInput type="number" placeholder="0.00" {...props} />;
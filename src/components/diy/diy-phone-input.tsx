import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyPhoneInput = (props: any) => <DiyTextInput type="tel" placeholder="+1 (555) 000-0000" {...props} />;
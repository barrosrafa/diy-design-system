import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyEmailInput = (props: any) => <DiyTextInput type="email" placeholder="name@apple.com" {...props} />;
import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyYearPicker = (props: any) => <DiyTextInput type="number" min="1900" max="2100" placeholder="YYYY" {...props} />;
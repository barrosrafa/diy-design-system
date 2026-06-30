import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyPercentInput = (props: any) => <div className="relative"><DiyTextInput type="number" className="pr-8" {...props} /><span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#86868b]">%</span></div>;
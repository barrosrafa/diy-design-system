import React from 'react';
import { cn } from '../../lib/utils';
import { DiyCode } from './diy-code';
import { DiyTextInput } from './diy-text-input';

export const DiyAddressForm = () => <div className="grid grid-cols-2 gap-4"><div className="col-span-2"><DiyTextInput placeholder="Full Name" /></div><div className="col-span-2"><DiyTextInput placeholder="Street Address" /></div><DiyTextInput placeholder="City" /><DiyTextInput placeholder="State" /><DiyTextInput placeholder="ZIP DiyCode" /><DiyTextInput placeholder="Country" /></div>;
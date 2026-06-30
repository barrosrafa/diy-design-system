import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyUrlInput = (props: any) => <DiyTextInput type="url" placeholder="https://" {...props} />;
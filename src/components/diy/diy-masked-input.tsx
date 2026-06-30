import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiyMaskedInput = (props: any) => <DiyTextInput placeholder="___-___-____" {...props} />;
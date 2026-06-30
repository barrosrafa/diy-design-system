import React from 'react';
import { cn } from '../../lib/utils';
import { DiyTextInput } from './diy-text-input';

export const DiySearchAutocomplete = (props: any) => <DiyTextInput type="search" placeholder="Start typing..." {...props} />;
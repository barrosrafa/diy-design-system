import React from 'react';
import { cn } from '../../lib/utils';
import { DiySelect } from './diy-select';
import { DiyTextInput } from './diy-text-input';

export const DiyMultiDatePicker = (props: any) => <DiyTextInput type="text" placeholder="DiySelect multiple dates..." {...props} />;
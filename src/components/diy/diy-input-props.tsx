import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyInputProps extends React.InputHTMLAttributes<HTMLInputElement> { error?: boolean; }
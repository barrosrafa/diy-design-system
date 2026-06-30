import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'danger'; size?: 'sm' | 'md' | 'lg' | 'icon'; }
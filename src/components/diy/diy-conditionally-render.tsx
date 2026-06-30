import React from 'react';
import { cn } from '../../lib/utils';

export const DiyConditionallyRender = ({ condition, children }: { condition: boolean, children: React.ReactNode }) => <>{condition ? children : null}</>;
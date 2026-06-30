import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMeter = ({ value, min = 0, max = 100 }: { value: number, min?: number, max?: number }) => <div className="w-full h-2 bg-[#e8e8ed] rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500" style={{ width: `${((value - min) / (max - min)) * 100}%` }}></div></div>;
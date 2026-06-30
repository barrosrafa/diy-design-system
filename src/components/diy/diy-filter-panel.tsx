import React from 'react';
import { cn } from '../../lib/utils';

export const DiyFilterPanel = () => <div className="w-64 shrink-0 space-y-8 pr-8 border-r border-[#d2d2d7] hidden md:block"><div><h4 className="font-semibold mb-4">Category</h4><div className="space-y-3"><label className="flex items-center gap-3"><input type="checkbox" className="rounded" /> Mac</label><label className="flex items-center gap-3"><input type="checkbox" className="rounded" /> iPad</label></div></div></div>;
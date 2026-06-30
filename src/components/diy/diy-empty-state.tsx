import React from 'react';
import { cn } from '../../lib/utils';

export const DiyEmptyState = ({ title, description, icon }: { title: string, description: string, icon?: React.ReactNode }) => <div className="flex flex-col items-center justify-center py-16 text-center px-4"><div className="w-20 h-20 bg-[#f5f5f7] rounded-full flex items-center justify-center text-4xl mb-6">{icon || '📄'}</div><h3 className="text-2xl font-semibold mb-2">{title}</h3><p className="text-[#86868b] max-w-md">{description}</p></div>;
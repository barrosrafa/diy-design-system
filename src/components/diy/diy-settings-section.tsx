import React from 'react';
import { cn } from '../../lib/utils';

export const SettingsSection = ({ title, children }: { title: string, children: React.ReactNode }) => <section className="mb-12"><h2 className="text-2xl font-semibold mb-6">{title}</h2><div className="bg-white rounded-3xl border border-[#d2d2d7] overflow-hidden">{children}</div></section>;

// Commerce & Pricing
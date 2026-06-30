import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyCookieConsent = () => <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white p-6 rounded-3xl shadow-2xl border border-black/5 z-50"><p className="text-sm mb-4">We use cookies to improve your experience.</p><div className="flex gap-2"><DiyButton size="sm" className="w-full">Accept</DiyButton><DiyButton size="sm" variant="secondary" className="w-full">Decline</DiyButton></div></div>;
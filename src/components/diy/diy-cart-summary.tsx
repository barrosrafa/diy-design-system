import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';

export const DiyCartSummary = () => <div className="bg-[#f5f5f7] p-8 rounded-3xl"><h3 className="text-2xl font-semibold mb-6">Order Summary</h3><div className="space-y-4 border-b border-[#d2d2d7] pb-6 mb-6"><div className="flex justify-between"><span>Subtotal</span><span>$1,999.00</span></div><div className="flex justify-between"><span>Shipping</span><span>Free</span></div></div><div className="flex justify-between text-2xl font-semibold mb-8"><span>Total</span><span>$1,999.00</span></div><DiyButton size="lg" className="w-full">Check Out</DiyButton></div>;
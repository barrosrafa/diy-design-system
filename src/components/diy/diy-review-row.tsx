import React from 'react';
import { cn } from '../../lib/utils';
import { DiyProductRating } from './diy-product-rating';

export const DiyReviewRow = () => <div className="py-8"><DiyProductRating rating={5} reviews={0} /><h4 className="font-semibold text-lg mt-2 mb-2">Best machine I've ever owned</h4><p className="text-[#1d1d1f] mb-4">The screen is gorgeous, the battery lasts all day, and it handles everything I throw at it without breaking a sweat.</p><p className="text-sm text-[#86868b]">By TechEnthusiast on Oct 20, 2026</p></div>;
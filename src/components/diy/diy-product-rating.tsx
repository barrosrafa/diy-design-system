import React from 'react';
import { cn } from '../../lib/utils';

export const DiyProductRating = ({ rating, reviews }: { rating: number, reviews: number }) => <div className="flex items-center gap-2"><div className="flex text-[#1d1d1f]">{'★'.repeat(Math.floor(rating))}{'☆'.repeat(5-Math.floor(rating))}</div><span className="text-sm text-[#0066cc] hover:underline cursor-pointer">{reviews} reviews</span></div>;

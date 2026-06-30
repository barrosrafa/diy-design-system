import React from 'react';
import { cn } from '../../lib/utils';

export const DiyProductPrice = ({ price, oldPrice }: { price: string, oldPrice?: string }) => <div className="flex items-end gap-3"><span className="text-3xl font-semibold">{price}</span>{oldPrice && <span className="text-lg text-[#86868b] line-through mb-1">{oldPrice}</span>}</div>;
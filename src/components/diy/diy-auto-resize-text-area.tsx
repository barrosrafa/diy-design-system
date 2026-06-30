import React from 'react';
import { cn } from '../../lib/utils';

export const DiyAutoResizeTextArea = (props: any) => <textarea className="w-full rounded-xl border border-[#d2d2d7] p-4 text-base resize-none overflow-hidden" rows={1} {...props} />;
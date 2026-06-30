import React from 'react';
import { cn } from '../../lib/utils';
import { DiyButton } from './diy-button';
import { DiyComment } from './diy-comment';

export const DiyCommentForm = () => <div className="flex gap-4 items-start"><div className="w-10 h-10 rounded-full bg-[#1d1d1f] shrink-0"></div><div className="flex-1 space-y-4"><textarea className="w-full min-h-[100px] border border-[#d2d2d7] rounded-2xl p-4 focus:outline-none focus:border-[#0066cc] resize-y" placeholder="Add a comment..."></textarea><div className="flex justify-end"><DiyButton>Post DiyComment</DiyButton></div></div></div>;
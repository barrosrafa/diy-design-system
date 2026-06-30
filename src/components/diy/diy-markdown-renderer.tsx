import React from 'react';
import { cn } from '../../lib/utils';

export const DiyMarkdownRenderer = ({ content }: { content: string }) => <div className="prose prose-lg prose-slate">{content}</div>;
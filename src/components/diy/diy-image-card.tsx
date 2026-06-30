import React from 'react';
import { cn } from '../../lib/utils';

export const DiyImageCard = ({ src, alt, title }: { src: string, alt: string, title: string }) => <div className="rounded-3xl overflow-hidden group cursor-pointer"><div className="aspect-[4/3] bg-[#f5f5f7] overflow-hidden"><img src={src} alt={alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" /></div><div className="pt-4"><h3 className="font-semibold text-lg">{title}</h3></div></div>;
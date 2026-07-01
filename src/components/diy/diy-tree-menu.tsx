import React from 'react';
import { cn } from '../../lib/utils';

export interface DiyTreeMenuNode {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: DiyTreeMenuNode[];
}

export interface DiyTreeMenuProps extends React.HTMLAttributes<HTMLUListElement> {
  nodes?: DiyTreeMenuNode[];
  depth?: number;
}

const DiyTreeMenuNode: React.FC<{ node: DiyTreeMenuNode; depth: number }> = ({ node, depth }) => {
  const [open, setOpen] = React.useState(false);
  const hasChildren = node.children && node.children.length > 0;
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn('flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors')}
        style={{ paddingLeft: `${(depth + 1) * 12}px` }}
        aria-expanded={hasChildren ? open : undefined}
      >
        {hasChildren && <span className={cn('text-xs text-gray-400 transition-transform', open && 'rotate-90')}>▶</span>}
        {node.icon && <span className="shrink-0">{node.icon}</span>}
        <span>{node.label}</span>
      </button>
      {hasChildren && open && (
        <ul role="group">{node.children!.map(c => <DiyTreeMenuNode key={c.id} node={c} depth={depth + 1} />)}</ul>
      )}
    </li>
  );
};

export const DiyTreeMenu = React.forwardRef<HTMLUListElement, DiyTreeMenuProps>(
  ({ className, nodes = [], depth = 0, ...props }, ref) => (
    <ul ref={ref} role="tree" className={cn('flex flex-col gap-0.5', className)} {...props}>
      {nodes.map(n => <DiyTreeMenuNode key={n.id} node={n} depth={depth} />)}
    </ul>
  )
);
DiyTreeMenu.displayName = 'DiyTreeMenu';

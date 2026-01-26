import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { cn } from '../utils/cn';
import { useAppStore } from '../store/useAppStore';

interface SortableItemProps {
  id: string;
  children: React.ReactNode;
}

export function SortableItem({ id, children }: SortableItemProps) {
  const isEditMode = useAppStore((state) => state.isEditMode);
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative group",
        isDragging && "z-50 opacity-50",
        isEditMode && "ring-2 ring-primary ring-offset-2 rounded-lg"
      )}
    >
      {isEditMode && (
        <div 
          {...attributes} 
          {...listeners}
          className="absolute -top-3 -right-3 z-10 p-1.5 bg-primary text-white rounded-full shadow-lg cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
        >
          <GripVertical size={14} />
        </div>
      )}
      {children}
    </div>
  );
}

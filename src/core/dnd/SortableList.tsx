"use client";

import { DndContext, DragEndEvent, closestCenter } from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";
import { usePageStore } from "../store/pageStore";
import { renderBlock } from "../renderer/renderBlock";

import { Block } from "@/types/page";

type Props = {
  block: Block;
};

const SortableItem = ({ block }: Props) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className=" flex items-center gap-2"
    >
      <div
        {...attributes}
        {...listeners}
        className="cursor-grab px-2"
      >
        ☰
      </div>
      <div className="flex-1">
        {renderBlock(block)}
      </div>
    </div>
  );
};

export const SortableList = () => {
  const { page, reorderBlocks } = usePageStore();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      reorderBlocks(active.id as string, over.id as string);
    }
  };

  return (
    <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext
        items={page.blocks.map((b) => b.id)}
        strategy={verticalListSortingStrategy}
      >
        {page.blocks.map((block) => (
          <SortableItem key={block.id} block={block} />
        ))}
      </SortableContext>
    </DndContext>
  );
};

"use client";

import { SortableList } from "@/core/dnd/SortableList";

export const Canvas = () => {
  return (
    <div className="max-w-md mx-auto space-y-2">
      <SortableList />
    </div>
  );
};
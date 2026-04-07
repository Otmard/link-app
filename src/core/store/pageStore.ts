import { create } from "zustand";
import { Page, Block } from "@/types/page";
import { arrayMove } from "@dnd-kit/sortable";

type Store = {
  page: Page;

  addBlock: (block: Block) => void;
  reorderBlocks: (activeId: string, overId: string) => void;
};

export const usePageStore = create<Store>((set, get) => ({
  page: {
    id: "1",
    blocks: [],
  },

  addBlock: (block) =>
    set((state) => ({
      page: {
        ...state.page,
        blocks: [...state.page.blocks, block],
      },
    })),

  reorderBlocks: (activeId, overId) => {
    const { blocks } = get().page;

    const oldIndex = blocks.findIndex((b) => b.id === activeId);
    const newIndex = blocks.findIndex((b) => b.id === overId);

    const newBlocks = arrayMove(blocks, oldIndex, newIndex);

    set((state) => ({
      page: {
        ...state.page,
        blocks: newBlocks,
      },
    }));
  },
}));
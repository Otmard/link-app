"use client";

import { useState } from "react";
import { usePageStore } from "@/core/store/pageStore";
import { v4 as uuid } from "uuid";
import { ButtonDialog } from "../blocks/button/ButtonDialog";

export const Toolbar = () => {
  const { addBlock } = usePageStore();
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        className="bg-black text-white px-4 py-2 rounded"
        onClick={() => setOpen(true)}
      >
        + Agregar botón
      </button>

      <ButtonDialog
        open={open}
        onOpenChange={setOpen}
        onSubmit={(data) => {
          addBlock({
            id: uuid(),
            type: "button",
            content: {
              text: data.text,
              url: data.url,
            },
            style: {
              variant: "default",
            },
          });
        }}
      />
    </div>
  );
};
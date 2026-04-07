"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ButtonBlockForm } from "./ButtonBlockForm";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  defaultValues?: {
    text: string;
    url: string;
  };

  onSubmit: (data: { text: string; url: string }) => void;
};

export const ButtonDialog = ({
  open,
  onOpenChange,
  defaultValues,
  onSubmit,
}: Props) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Configurar botón</DialogTitle>
        </DialogHeader>

        <ButtonBlockForm
          defaultValues={defaultValues}
          onSubmit={(data) => {
            onSubmit(data);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
};
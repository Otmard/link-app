"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";

type FormValues = {
  text: string;
  url: string;
};

type Props = {
  defaultValues?: FormValues;
  onSubmit: (data: FormValues) => void;
};

export const ButtonBlockForm = ({ defaultValues, onSubmit }: Props) => {
  const { register, handleSubmit } = useForm<FormValues>({
    defaultValues: defaultValues || {
      text: "",
      url: "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <input
        {...register("text")}
        placeholder="Texto del botón"
        className="w-full border p-2 rounded"
      />

      <input
        {...register("url")}
        placeholder="https://..."
        className="w-full border p-2 rounded"
      />

      <Button type="submit" className="w-full">
        Guardar
      </Button>
    </form>
  );
};
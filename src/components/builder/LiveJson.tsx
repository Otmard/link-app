"use client";

import { usePageStore } from "@/core/store/pageStore";

export const LiveJson = () => {
  const page = usePageStore((state) => state.page);

  return (
    <div className="mt-6">
      <h2 className="font-bold mb-2">Estado de la página</h2>

      <pre className="bg-black text-green-400 p-4 rounded text-xs overflow-auto max-h-[400px]">
        {JSON.stringify(page, null, 2)}
      </pre>
    </div>
  );
};
import { Canvas } from "@/components/builder/Canvas";
import { LiveJson } from "@/components/builder/LiveJson";
import { Toolbar } from "@/components/builder/Toolbar";

export default function EditorPage() {
  return (
    <div className="p-4">
      <Toolbar />
      <Canvas />
      <LiveJson />
    </div>
  );
}

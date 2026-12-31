import ToolPageLayout from "@/components/ui/ToolPageLayout";
import RemoveBgTool from "@/components/tools/RemoveBg";
import { Eraser } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Remove Background: Filzy",
  description: "Remove image backgrounds automatically using AI, directly in your browser. No uploads.",
};

export default function RemoveBgPage() {
  return (
    <ToolPageLayout
      toolId="remove-bg"
      title="Remove Background"
      description="Remove image backgrounds in your browser with an ONNX model downloaded once from CDN. Your images stay on your device."
      icon={<Eraser className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />}
      gradient="from-violet-400 to-purple-600"
    >
      <RemoveBgTool />
    </ToolPageLayout>
  );
}

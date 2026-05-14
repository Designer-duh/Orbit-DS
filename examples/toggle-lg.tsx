import { TextItalic } from "@phosphor-icons/react";
import { Toggle } from "@/components/ui/toggle"

export default function ToggleLg() {
  return (
    <Toggle size="lg" aria-label="Toggle italic">
      <TextItalic />
    </Toggle>
  )
}

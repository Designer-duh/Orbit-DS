import { TextItalic } from "@phosphor-icons/react";
import { Toggle } from "@/components/ui/toggle"

export default function ToggleSm() {
  return (
    <Toggle size="sm" aria-label="Toggle italic">
      <TextItalic />
    </Toggle>
  )
}

import { TextItalic } from "@phosphor-icons/react";
import { Toggle } from "@/components/ui/toggle"

export default function ToggleWithText() {
  return (
    <Toggle aria-label="Toggle italic">
      <TextItalic />
      TextItalic
    </Toggle>
  )
}

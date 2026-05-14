import { TextUnderline } from "@phosphor-icons/react";
import { Toggle } from "@/components/ui/toggle"

export default function ToggleDisabled() {
  return (
    <Toggle aria-label="Toggle italic" disabled>
      <TextUnderline className="h-4 w-4" />
    </Toggle>
  )
}

import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SheetSide from '../../examples/sheet-side'

const meta: Meta<typeof SheetSide> = {
  title: 'Components/Sheet',
  component: SheetSide,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SheetSide>

export const Side: Story = {}

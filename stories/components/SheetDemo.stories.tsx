import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SheetDemo from '../../examples/sheet-demo'

const meta: Meta<typeof SheetDemo> = {
  title: 'Components/Sheet',
  component: SheetDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SheetDemo>

export const Default: Story = {}

import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonDefault from '../../examples/button-default'

const meta: Meta<typeof ButtonDefault> = {
  title: 'Components/Button',
  component: ButtonDefault,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonDefault>

export const Primary: Story = {}

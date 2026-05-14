import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldChoiceCard from '../../examples/field-choice-card'

const meta: Meta<typeof FieldChoiceCard> = {
  title: 'Components/Field',
  component: FieldChoiceCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldChoiceCard>

export const ChoiceCard: Story = {}

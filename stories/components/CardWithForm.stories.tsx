import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CardWithForm from '../../examples/card-with-form'

const meta: Meta<typeof CardWithForm> = {
  title: 'Components/Card',
  component: CardWithForm,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CardWithForm>

export const WithForm: Story = {}

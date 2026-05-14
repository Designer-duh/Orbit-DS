import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import AccordionDemo from '../../examples/accordion-demo'

const meta: Meta<typeof AccordionDemo> = {
  title: 'Components/Accordion',
  component: AccordionDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof AccordionDemo>

export const Default: Story = {}

import type { Preview } from '@storybook/nextjs-vite'
import React from 'react'
import { TooltipProvider } from '../components/ui/tooltip'
import { Toaster } from '../components/ui/sonner'
import '../app/globals.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'orbit',
      values: [
        { name: 'orbit', value: 'var(--background)' },
        { name: 'muted', value: 'var(--muted)' },
        { name: 'dark', value: 'oklch(0.18 0.02 247)' },
      ],
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Orbit',
          ['Introduction', 'Design Tokens', 'Typography', 'Colors'],
          'Foundations',
          'Components',
          ['Inputs', 'Display', 'Feedback', 'Navigation', 'Overlay', 'Layout'],
          'Icons',
        ],
      },
    },
  },
  decorators: [
    (Story, ctx) => {
      const layout = ctx.parameters?.layout
      const inner = (
        <TooltipProvider>
          <Story />
          <Toaster />
        </TooltipProvider>
      )
      // Fullscreen stories (icon catalog, sidebar) get no width wrapper
      if (layout === 'fullscreen' || layout === 'padded') {
        return <div className="antialiased font-sans text-foreground">{inner}</div>
      }
      // Default: contain content so demos don't stretch infinitely
      return (
        <div className="antialiased font-sans text-foreground">
          <div className="mx-auto flex w-[min(calc(100vw-3rem),720px)] items-center justify-center">
            {inner}
          </div>
        </div>
      )
    },
  ],
}

export default preview

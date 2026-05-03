import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Cost Calculator — Know Your AI Costs Before You Run',
  description: 'Estimate token usage and costs across OpenAI, Anthropic, and Google AI before executing prompts. Batch optimization and usage tracking included.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fcee5d22-828b-4f70-8147-638e79d68b54"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}

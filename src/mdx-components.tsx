import type { MDXComponents } from 'mdx/types'
import { CodeBlock } from '@/components/CodeBlock'
import { Callout } from '@/components/Callout'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Use custom components for code blocks
    pre: ({ children, ...props }) => {
      return <CodeBlock {...props}>{children}</CodeBlock>
    },
    // Custom callout component
    Callout,
    // Pass through all other components
    ...components,
  }
}

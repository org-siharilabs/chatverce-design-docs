import createMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for GitHub Pages
  output: 'export',
  
  // Configure page extensions to include MDX
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  
  // Base path for GitHub Pages (update this to match your repo name)
  basePath: process.env.NODE_ENV === 'production' ? '/chatverce-design-docs' : '',
  
  // Image optimization (disabled for static export)
  images: {
    unoptimized: true,
  },
  
  // Trailing slashes for GitHub Pages compatibility
  trailingSlash: true,
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})

export default withMDX(nextConfig)

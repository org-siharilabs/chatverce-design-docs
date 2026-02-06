'use client'

import { useState } from 'react'

export default function AnimationsPage() {
  const [showFade, setShowFade] = useState(true)
  const [showSlide, setShowSlide] = useState(true)
  const [showScale, setShowScale] = useState(true)

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-display mb-4">Animations</h1>
        <p className="text-xl text-gray-600">
          Motion guidelines for smooth, purposeful interactions throughout Chatverce.
        </p>
      </div>

      {/* Principles */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Motion Principles</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 bg-gray-50 rounded-xl">
            <h3 className="font-semibold mb-2">Purposeful</h3>
            <p className="text-sm text-gray-600">Every animation should serve a purpose — guide attention, show state, or provide feedback.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <h3 className="font-semibold mb-2">Quick</h3>
            <p className="text-sm text-gray-600">Animations should feel instant. 150-300ms for most transitions. Never block the user.</p>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl">
            <h3 className="font-semibold mb-2">Subtle</h3>
            <p className="text-sm text-gray-600">Motion should enhance, not distract. If you notice the animation, it&apos;s too much.</p>
          </div>
        </div>
      </section>

      {/* Timing */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Duration Scale</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm font-mono text-gray-500">75ms</div>
            <div className="flex-1 text-sm">Micro interactions (button press, toggle)</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm font-mono text-gray-500">150ms</div>
            <div className="flex-1 text-sm">Fast transitions (hover states, focus)</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm font-mono text-gray-500">200ms</div>
            <div className="flex-1 text-sm">Standard transitions (color, opacity)</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm font-mono text-gray-500">300ms</div>
            <div className="flex-1 text-sm">Complex transitions (modals, panels)</div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-24 text-sm font-mono text-gray-500">500ms</div>
            <div className="flex-1 text-sm">Page transitions, large reveals</div>
          </div>
        </div>
      </section>

      {/* Easing */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Easing Functions</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-2">ease-out</h3>
            <p className="text-sm text-gray-600 mb-4">Elements entering the screen. Fast start, slow end.</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">cubic-bezier(0, 0, 0.2, 1)</code>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-2">ease-in</h3>
            <p className="text-sm text-gray-600 mb-4">Elements leaving the screen. Slow start, fast end.</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">cubic-bezier(0.4, 0, 1, 1)</code>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-2">ease-in-out</h3>
            <p className="text-sm text-gray-600 mb-4">Elements moving on screen. Smooth both directions.</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">cubic-bezier(0.4, 0, 0.2, 1)</code>
          </div>
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-2">linear</h3>
            <p className="text-sm text-gray-600 mb-4">Progress indicators, loading bars only.</p>
            <code className="text-xs bg-gray-100 px-2 py-1 rounded">cubic-bezier(0, 0, 1, 1)</code>
          </div>
        </div>
      </section>

      {/* Interactive Examples */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Interactive Examples</h2>
        <div className="grid grid-cols-3 gap-6">
          {/* Fade */}
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Fade</h3>
            <div className="h-20 flex items-center justify-center mb-4">
              <div 
                className={`w-16 h-16 bg-primary rounded-lg transition-opacity duration-300 ${showFade ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
            <button 
              onClick={() => setShowFade(!showFade)}
              className="btn-secondary w-full text-sm"
            >
              Toggle Fade
            </button>
          </div>

          {/* Slide */}
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Slide</h3>
            <div className="h-20 flex items-center justify-center mb-4 overflow-hidden">
              <div 
                className={`w-16 h-16 bg-emerald-500 rounded-lg transition-transform duration-300 ${showSlide ? 'translate-x-0' : '-translate-x-full'}`}
              />
            </div>
            <button 
              onClick={() => setShowSlide(!showSlide)}
              className="btn-secondary w-full text-sm"
            >
              Toggle Slide
            </button>
          </div>

          {/* Scale */}
          <div className="p-6 border rounded-xl">
            <h3 className="font-semibold mb-4">Scale</h3>
            <div className="h-20 flex items-center justify-center mb-4">
              <div 
                className={`w-16 h-16 bg-amber-500 rounded-lg transition-transform duration-300 ${showScale ? 'scale-100' : 'scale-0'}`}
              />
            </div>
            <button 
              onClick={() => setShowScale(!showScale)}
              className="btn-secondary w-full text-sm"
            >
              Toggle Scale
            </button>
          </div>
        </div>
      </section>

      {/* Code Examples */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Tailwind Classes</h2>
        <div className="prose max-w-none">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <code>{`// Standard transition
className="transition-colors duration-200"

// Hover with transform
className="transition-all duration-200 hover:scale-105"

// Fade in/out
className="transition-opacity duration-300"

// Slide transition
className="transition-transform duration-300"

// Complex (multiple properties)
className="transition-all duration-300 ease-out"`}</code>
          </pre>
        </div>
      </section>
    </div>
  )
}

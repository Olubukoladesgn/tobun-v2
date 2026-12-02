import { ArrowUp } from 'lucide-react'
import { Affix, Transition } from '@mantine/core'
import { useWindowScroll } from '@mantine/hooks'

export function ScrollToTop() {
  const [scroll, scrollTo] = useWindowScroll()
  const showButton = scroll.y > 100 // Show after scrolling 100px

  return (
    <Affix position={{ bottom: 20, right: 20 }}>
      <Transition transition="slide-up" mounted={showButton}>
        {(transitionStyles) => (
          <button
            onClick={() => scrollTo({ y: 0 })}
            className="rounded-full border-2 border-[#5fb34a] bg-black/40 p-3 text-[#5fb34a] backdrop-blur-sm transition-colors hover:bg-[#5fb34a]/20 md:p-4"
            style={{ ...transitionStyles }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} className="md:size-7.5" />
          </button>
        )}
      </Transition>
    </Affix>
  )
}

import * as React from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined)

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)

    const onChange = () => {
      setIsMobile(mql.matches)
    }

    // Debounce resize events to prevent excessive re-renders
    let timeoutId: NodeJS.Timeout
    const debouncedOnChange = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(onChange, 150)
    }

    // Use matchMedia listener for better performance
    mql.addEventListener('change', onChange)

    // Also listen to window resize as a fallback with debouncing
    window.addEventListener('resize', debouncedOnChange)

    // Set initial state
    setIsMobile(mql.matches)

    return () => {
      clearTimeout(timeoutId)
      mql.removeEventListener('change', onChange)
      window.removeEventListener('resize', debouncedOnChange)
    }
  }, [])

  return !!isMobile
}

import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// After an internal page change, keyboard and screen-reader reading order starts
// on the new main content without interfering with the curtain or scroll links.
export default function RouteFocus() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useLayoutEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    document.getElementById('content')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

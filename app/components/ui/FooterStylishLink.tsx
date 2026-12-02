import React from 'react'

type LinkProps = {
  item: string
  href?: string
}

// Slides right with a growing dash on hover. Uses transforms only, so it's
// smooth (the old version jumped padding-left, which re-lays out the page).
const FooterStylishLink = ({ item, href = '#' }: LinkProps) => {
  return (
    <a
      href={href}
      className="group relative block w-fit text-sm text-gray-300 transition-colors duration-300 hover:text-emerald-500"
    >
      <span
        aria-hidden
        className="absolute left-0 top-1/2 h-0.5 w-2 -translate-y-1/2 origin-left scale-x-0 bg-emerald-500 transition-transform duration-300 group-hover:scale-x-100"
      />
      <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-3">
        {item}
      </span>
    </a>
  )
}

export default FooterStylishLink

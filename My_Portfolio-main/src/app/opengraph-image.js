import { createElement as h } from 'react'
import { ImageResponse } from 'next/og'

// Social preview card (1200x630), rendered at request time so the repo keeps no
// binary assets. Next wires this file into og:image and twitter:image.
export const alt =
  'Ibrahim Mohammed, Junior Full-Stack Developer: full-stack developer building tested, accessible web apps.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const RED = '#C1121F', RED_DARK = '#E8413C', INK = '#111111', MUTED = '#8a8a8a', BODY = '#3d3d3d'
const tech = ['React', 'Next.js', 'Node.js', 'NestJS', 'PostgreSQL']

// Open-source faces, from the same families the site self-hosts.
const FONT_URLS = {
  geist: 'https://raw.githubusercontent.com/vercel/geist-font/main/fonts/Geist/ttf/Geist-Regular.ttf',
  geistMono: 'https://raw.githubusercontent.com/vercel/geist-font/main/fonts/GeistMono/ttf/GeistMono-Regular.ttf',
  serif: 'https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Regular.ttf',
  serifItalic: 'https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/InstrumentSerif-Italic.ttf',
}

async function loadFont(url, name, style) {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    return { name, data: await res.arrayBuffer(), weight: 400, style }
  } catch {
    return null
  }
}

function card() {
  return h('div', {
    style: {
      display: 'flex', flexDirection: 'column', width: '1200px', height: '630px',
      backgroundColor: '#ffffff', padding: '52px 80px 0 80px', fontFamily: 'Geist', color: INK,
    },
  },
    h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' } },
      h('div', { style: { display: 'flex', fontFamily: 'Instrument Serif', fontSize: '38px', lineHeight: 1 } },
        h('span', null, 'IM'), h('span', { style: { color: RED } }, '.')),
      h('div', { style: { display: 'flex', fontFamily: 'Geist Mono', fontSize: '15px', letterSpacing: '3.4px', color: MUTED } }, 'PORTFOLIO')),
    h('div', { style: { display: 'flex', height: '1px', backgroundColor: '#e6e6e6', marginTop: '26px' } }),
    h('div', { style: { display: 'flex', fontFamily: 'Geist Mono', fontSize: '16px', letterSpacing: '4px', color: RED, marginTop: '26px' } }, 'IBRAHIM MOHAMMED'),
    h('div', { style: { display: 'flex', flexDirection: 'column', fontFamily: 'Instrument Serif', fontSize: '78px', lineHeight: 1.05, marginTop: '14px' } },
      h('div', { style: { display: 'flex' } }, 'Full-stack developer'),
      h('div', { style: { display: 'flex' } }, 'building tested,'),
      h('div', { style: { display: 'flex' } },
        h('span', { style: { color: RED, fontStyle: 'italic' } }, 'accessible'),
        h('span', null, '\u00A0web apps.'))),
    h('div', { style: { display: 'flex', fontSize: '23px', lineHeight: 1.42, color: BODY, marginTop: '18px', width: '950px' } },
      'React, Next.js, Node.js, PostgreSQL and AI APIs, with the validation, tests and accessibility that make software dependable.'),
    h('div', {
      style: {
        display: 'flex', alignItems: 'center', position: 'absolute', left: 0, right: 0, bottom: 0,
        height: '78px', backgroundColor: INK, padding: '0 80px', fontFamily: 'Geist Mono',
        fontSize: '15.5px', letterSpacing: '2px', color: '#f2f2f2',
      },
    },
      ...tech.flatMap((t, i) => i === 0
        ? [h('div', { key: t, style: { display: 'flex' } }, t.toUpperCase())]
        : [h('div', { key: t + 'd', style: { display: 'flex', width: '6px', height: '6px', borderRadius: '3px', backgroundColor: RED_DARK, margin: '0 16px' } }),
           h('div', { key: t, style: { display: 'flex' } }, t.toUpperCase())]),
      h('div', { style: { display: 'flex', marginLeft: 'auto', color: MUTED, fontSize: '13.5px', letterSpacing: '1.4px' } }, 'hima-portfolio-taupe.vercel.app')))
}

export default async function OpengraphImage() {
  // If a font cannot be fetched the card still renders in the default face.
  const fonts = (
    await Promise.all([
      loadFont(FONT_URLS.geist, 'Geist', 'normal'),
      loadFont(FONT_URLS.geistMono, 'Geist Mono', 'normal'),
      loadFont(FONT_URLS.serif, 'Instrument Serif', 'normal'),
      loadFont(FONT_URLS.serifItalic, 'Instrument Serif', 'italic'),
    ])
  ).filter(Boolean)

  return new ImageResponse(card(), { ...size, fonts })
}

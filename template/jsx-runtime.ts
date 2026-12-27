const VOID_TAGS = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'source',
  'track',
  'wbr',
])

export class RawHtml {
  constructor(readonly html: string) {}
  toString() {
    return this.html
  }
}

export const raw = (html: string): RawHtml => new RawHtml(html)

export type Child = string | number | boolean | null | undefined | RawHtml | Child[]
export type Props = Record<string, unknown> & { children?: Child }
export type Component<P = Props> = (props: P) => string | RawHtml

function renderChild(child: Child): string {
  if (child === null || child === undefined || typeof child === 'boolean') return ''
  if (child instanceof RawHtml) return child.html
  if (Array.isArray(child)) return child.map(renderChild).join('')
  return Bun.escapeHTML(String(child))
}

function renderAttrs(props: Props): string {
  const parts: string[] = []
  for (const [key, val] of Object.entries(props)) {
    if (key === 'children' || val === null || val === undefined || val === false) continue
    if (val === true) parts.push(key)
    else parts.push(`${key}="${Bun.escapeHTML(String(val))}"`)
  }
  return parts.length ? ' ' + parts.join(' ') : ''
}

export function jsx(tag: string | Component<any>, props: Props = {}): RawHtml {
  if (typeof tag === 'function') {
    const out = tag(props)
    return out instanceof RawHtml ? out : raw(out)
  }

  const attrs = renderAttrs(props)
  if (VOID_TAGS.has(tag)) return raw(`<${tag}${attrs} />`)

  const children = renderChild(props.children)
  return raw(`<${tag}${attrs}>${children}</${tag}>`)
}

export const Fragment = ({ children }: { children?: Child }): RawHtml => raw(renderChild(children))

export const jsxs = jsx
export const jsxDEV = jsx

export const render = (node: RawHtml | string): string =>
  node instanceof RawHtml ? node.html : node

export namespace JSX {
  export type Element = RawHtml
  export interface ElementChildrenAttribute {
    children: {}
  }
  export interface IntrinsicElements {
    [tag: string]: Record<string, unknown>
  }
}

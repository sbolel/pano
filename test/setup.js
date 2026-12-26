import { JSDOM } from 'jsdom'

const dom = new JSDOM('<html><body></body></html>')
globalThis.window = dom.window
globalThis.document = dom.window.document

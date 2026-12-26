import './setup.js'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import test from 'node:test'

const require = createRequire(import.meta.url)
globalThis.HTMLElement = window.HTMLElement
window.requestAnimationFrame = () => 1
window.cancelAnimationFrame = () => {}

// Only the drawing surface is stubbed. Exercise real Viewer and Panorama events.
window.HTMLCanvasElement.prototype.getContext = () => ({
  scale () {}, clearRect () {}, beginPath () {}, arc () {}, fill () {}, stroke () {}, closePath () {}
})

for (const format of ['ESM', 'CommonJS']) {
  test(format + ' shares external Panolens objects and the animation clock', async t => {
    const load = format === 'ESM' ? name => import(name) : require
    const Pano = await load('pano')
    const clock = window.TWEEN
    const Panolens = await load('panolens')
    const Three = await load('three')
    assert.equal(Pano.PANOLENS.ImagePanorama, Panolens.ImagePanorama)
    assert.equal(window.TWEEN, clock)

    const renderer = {
      domElement: document.createElement('canvas'),
      setPixelRatio () {},
      getPixelRatio () { return 1 },
      setClearColor () {},
      setSize () {},
      clear () {},
      clearDepth () {},
      render () {}
    }
    const getConfig = Pano.Element.getConfig
    Pano.Element.getConfig = container => ({ ...getConfig(container), renderer })
    t.after(() => { Pano.Element.getConfig = getConfig })
    document.body.innerHTML = '<pano width="500" height="250" src="data:image/png;base64,"></pano>'
    const container = document.body.firstElementChild
    container.style.display = format === 'CommonJS' ? 'grid' : 'block'
    if (format === 'CommonJS') container.style.position = 'absolute'
    const element = new Pano.Element(container)
    t.after(() => element.viewer.destroy())
    element.init()
    assert.equal(container.style.position, format === 'CommonJS' ? 'absolute' : 'relative')
    assert.equal(container.style.display, format === 'CommonJS' ? 'grid' : 'flow-root')
    const click = { target: renderer.domElement, clientX: 50, clientY: 50, preventDefault () {} }
    for (const hidden of [true, false]) {
      element.viewer.onMouseDown(click)
      element.viewer.onMouseUp(click)
      assert.equal(element.viewer.widget.barElement.isHidden, hidden)
    }
    assert.ok(element.pano instanceof Three.Mesh)
    assert.ok(element.pano instanceof Panolens.ImagePanorama)
    const spot = new Panolens.Infospot()
    element.pano.add(spot)
    element.pano.toggleInfospotVisibility(true)
    clock.update(performance.now() + 1000)
    assert.equal(spot.container, container)
    assert.equal(typeof spot.HANDLER_FOCUS, 'function')
    assert.equal(spot.material.opacity, 1)

    const other = new Panolens.Panorama()
    element.viewer.add(other)
    element.viewer.setPanorama(other)
    clock.update(performance.now() + 3000)
    assert.equal(other.container, container)
    assert.equal(other.loaded, true)
    assert.equal(other.material.opacity, 1)
  })
}

test('Both browser builds include third-party notices inline', () => {
  for (const name of ['pano-vendor.js', 'pano-vendor.min.js']) {
    const contents = readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8')
    for (const credit of ['Ray Chen', 'Tween.js authors', 'Robert Penner', 'three.js authors']) {
      assert.ok(contents.includes(credit), name + ' missing ' + credit)
    }
  }
})

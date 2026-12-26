/**
 * Pano.js
 * @version 3.0.0
 * @license MIT
 * @exports Pano
 * @requires panolens.js
 */
import * as THREE from 'three'

import * as PANOLENS from 'panolens'

export { PANOLENS }

// expose THREE to window
if (typeof window !== 'undefined' && typeof window.THREE === 'undefined') {
  window.THREE = THREE
}

/**
 * @class Element
 * @desc An element is a single panorama.
 * @param {DOMElement} container - A DOM element that contains the pano.
 * @returns {Element} - Returns a new Element object.
 * @example
 * <pano src="assets/panos/1.jpg" caption="This is a caption."></pano>
 * <script>
 *  const pano = new Pano.Element(document.getElementsByTagName('pano')[0]);
 *  pano.init();
 * </script>
 */
export class Element {
  static getConfig (container) {
    if (!container || typeof container === 'undefined') {
      throw new Error('Pano.Element.getConfig requires a container argument that is a DOM element.')
    }
    return {
      container,
      autoHideControlBar: true,
      autoHideInfospot: true,
      controlBar: true,
      controlButtons: ['fullscreen', 'setting']
    }
  }

  constructor (container) {
    if (!container || typeof container === 'undefined') {
      throw new Error('No jQuery pattern for panorama container provided.')
    }
    this.container = container
    // Keep the absolutely positioned settings mask inside this viewer.
    const { position, display } = container.ownerDocument.defaultView.getComputedStyle(container)
    if (!position || position === 'static') container.style.position = 'relative'
    // Contain Panolens' floated controls so they cannot shift the next canvas.
    if (display === 'block') container.style.display = 'flow-root'
    // calculate the aspect ratio for the pano container
    const width = Number(this.container.attributes.width.nodeValue) * 1.0
    const height = Number(this.container.attributes.height.nodeValue) * 1.0
    const aspect = height / width
    const targetHeight = aspect * this.container.parentElement.offsetWidth
    // A caption needs room in normal flow, outside the canvas and Settings mask.
    this.config = Element.getConfig(container)
    let surface = container
    if (container.getAttribute('caption') && this.config.container === container) {
      // Keep the viewport and caption together as one full-width flex or grid item.
      const content = container.ownerDocument.createElement('div')
      content.className = 'pano-content'
      content.style.width = '100%'
      content.style.minWidth = '0px'
      container.appendChild(content)
      this.captionContainer = content
      surface = container.ownerDocument.createElement('div')
      surface.className = 'pano-viewport'
      surface.style.position = 'relative'
      surface.style.display = 'flow-root'
      container.style.height = 'auto'
      content.appendChild(surface)
      this.config.container = surface
    }
    surface.style.height = `${targetHeight}px`
    // set the img src from container attributes
    this.src = this.container.attributes.src.nodeValue
    // initialize the panorama and camera
    this.pano = new PANOLENS.ImagePanorama(this.src)
    this.viewer = new PANOLENS.Viewer(this.config)
  }

  init () {
    this.viewer.add(this.pano)
    this.appendCaption()
  }

  appendCaption () {
    this.caption = this.container.getAttribute('caption')
    if (this.caption) {
      const captionDiv = document.createElement('em')
      captionDiv.appendChild(document.createTextNode(this.caption))
      const parent = this.captionContainer || this.container
      parent.appendChild(captionDiv)
    }
  }
}

/**
 * @class Page
 * @desc A page is a collection of panos.
 * @param {Array} containers - An array of DOM elements that contain the panos.
 * @returns {Page} - Returns a new Page object.
 * @example
 * <pano src="assets/panos/1.jpg" caption="This is a caption."></pano>
 * <pano src="assets/panos/2.jpg" caption="This is a caption."></pano>
 * <script>
 *  const panos = document.getElementsByTagName('pano');
 *  const page = new Pano.Page(panos);
 *  page.init();
 * </script>
 */
export class Page {
  constructor (containers) {
    if (!containers || typeof containers === 'undefined') {
      throw new Error('No jQuery pattern for panorama container provided.')
    }
    this.panos = []
    this.elements = typeof containers === 'string'
      ? document.getElementsByTagName(containers)
      : containers
    for (let i = 0; i < this.elements.length; i++) {
      this.panos.push(new Element(this.elements[i]))
    }
  }

  init () {
    for (let i = 0; i < this.panos.length; i++) {
      this.panos[i].init()
    }
  }
}

const Pano = {
  PANOLENS,
  Element,
  Page
}

export default Pano

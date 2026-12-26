import Pano, { Element, Page } from '../../src/index.js'

import { expect } from 'chai'
import * as THREE from 'three'
import * as PANOLENS from 'panolens'

/* global describe, it */
describe('pano Library', () => {
  it('loads the local Panolens build with the same Three.js classes', () => {
    const panorama = new PANOLENS.ImagePanorama('/image.jpg')
    expect(PANOLENS.THREE_REVISION).to.equal(THREE.REVISION)
    expect(panorama).to.be.instanceOf(THREE.Mesh)
  })

  it('accepts a panorama with no caption', () => {
    const container = document.createElement('pano')
    Element.prototype.appendCaption.call({ container })
    expect(container.children.length).to.equal(0)
  })

  it('inserts a caption as text', () => {
    const container = document.createElement('pano')
    const caption = '<b>Literal caption</b>'
    container.setAttribute('caption', caption)
    Element.prototype.appendCaption.call({ container })
    expect(container.querySelector('em').textContent).to.equal(caption)
    expect(container.querySelector('b')).to.equal(null)
  })

  describe('constructor', () => {
    it('creates pano object', () => {
      expect(Pano).to.be.an('object')
    })
  })

  describe('Element', () => {
    it('is exported', () => {
      expect(Element).to.be.a('function')
    })
    it('exports to default', () => {
      expect(Pano).to.respondTo('Element')
    })
  })
  describe('Page', () => {
    it('is exported', () => {
      expect(Page).to.be.a('function')
    })
    it('exports to default', () => {
      expect(Pano).to.respondTo('Page')
    })
  })
})

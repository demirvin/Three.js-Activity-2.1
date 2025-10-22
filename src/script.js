import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Lights
 */
// 1. Ambient Light - Creates uniform omnidirectional light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.2)
scene.add(ambientLight)

// 2. Directional Light - Simulates sunlight (parallel light rays)
const directionalLight = new THREE.DirectionalLight(0xff6600, 0.4)
directionalLight.position.set(1, 0.25, 0)
scene.add(directionalLight)

// 3. Hemisphere Light - Combines sky and ground colors
const hemisphereLight = new THREE.HemisphereLight(0x00aaff, 0xff4400, 0.3)
scene.add(hemisphereLight)

// 4. Point Light - Emits light uniformly in all directions
const pointLight = new THREE.PointLight(0x00ff88, 0.6, 10, 2)
pointLight.position.set(1, -0.5, 1)
scene.add(pointLight)

// 5. Rect Area Light - Simulates soft, rectangular light
const rectAreaLight = new THREE.RectAreaLight(0xff00ff, 2, 1, 1)
rectAreaLight.position.set(-1.5, 0, 1.5)
rectAreaLight.lookAt(new THREE.Vector3())
scene.add(rectAreaLight)

// 6. Spot Light - Produces a cone of light
const spotLight = new THREE.SpotLight(0xffff00, 0.5, 10, Math.PI * 0.1, 0.25, 1)
spotLight.position.set(0, 2, 3)
scene.add(spotLight)
scene.add(spotLight.target)
spotLight.target.position.x = -0.75

/**
 * Light Helpers
 */
const hemisphereHelper = new THREE.HemisphereLightHelper(hemisphereLight, 0.2)
const directionalHelper = new THREE.DirectionalLightHelper(directionalLight, 0.2)
const pointHelper = new THREE.PointLightHelper(pointLight, 0.2)
const spotHelper = new THREE.SpotLightHelper(spotLight)
const rectHelper = new RectAreaLightHelper(rectAreaLight)

scene.add(hemisphereHelper, directionalHelper, pointHelper, spotHelper, rectHelper)

/**
 * GUI Controls
 */
// Ambient Light Controls
const ambientLightFolder = gui.addFolder('Ambient Light')
ambientLightFolder.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
ambientLightFolder.addColor(ambientLight, 'color')

// Directional Light Controls
const directionalLightFolder = gui.addFolder('Directional Light')
directionalLightFolder.add(directionalLight, 'intensity').min(0).max(1).step(0.001)
directionalLightFolder.addColor(directionalLight, 'color')
directionalLightFolder.add(directionalLight.position, 'x').min(-5).max(5).step(0.1)
directionalLightFolder.add(directionalLight.position, 'y').min(-5).max(5).step(0.1)
directionalLightFolder.add(directionalLight.position, 'z').min(-5).max(5).step(0.1)

// Hemisphere Light Controls
const hemisphereLightFolder = gui.addFolder('Hemisphere Light')
hemisphereLightFolder.add(hemisphereLight, 'intensity').min(0).max(1).step(0.001)
hemisphereLightFolder.addColor(hemisphereLight, 'color')
hemisphereLightFolder.addColor(hemisphereLight, 'groundColor')

// Point Light Controls
const pointLightFolder = gui.addFolder('Point Light')
pointLightFolder.add(pointLight, 'intensity').min(0).max(1).step(0.001)
pointLightFolder.addColor(pointLight, 'color')
pointLightFolder.add(pointLight, 'distance').min(0).max(20).step(0.1)
pointLightFolder.add(pointLight, 'decay').min(0).max(5).step(0.1)
pointLightFolder.add(pointLight.position, 'x').min(-5).max(5).step(0.1)
pointLightFolder.add(pointLight.position, 'y').min(-5).max(5).step(0.1)
pointLightFolder.add(pointLight.position, 'z').min(-5).max(5).step(0.1)

// Rect Area Light Controls
const rectAreaLightFolder = gui.addFolder('Rect Area Light')
rectAreaLightFolder.add(rectAreaLight, 'intensity').min(0).max(5).step(0.1)
rectAreaLightFolder.addColor(rectAreaLight, 'color')
rectAreaLightFolder.add(rectAreaLight, 'width').min(0).max(5).step(0.1)
rectAreaLightFolder.add(rectAreaLight, 'height').min(0).max(5).step(0.1)
rectAreaLightFolder.add(rectAreaLight.position, 'x').min(-5).max(5).step(0.1)
rectAreaLightFolder.add(rectAreaLight.position, 'y').min(-5).max(5).step(0.1)
rectAreaLightFolder.add(rectAreaLight.position, 'z').min(-5).max(5).step(0.1)

// Spot Light Controls
const spotLightFolder = gui.addFolder('Spot Light')
spotLightFolder.add(spotLight, 'intensity').min(0).max(1).step(0.001)
spotLightFolder.addColor(spotLight, 'color')
spotLightFolder.add(spotLight, 'distance').min(0).max(20).step(0.1)
spotLightFolder.add(spotLight, 'angle').min(0).max(Math.PI / 2).step(0.01)
spotLightFolder.add(spotLight, 'penumbra').min(0).max(1).step(0.01)
spotLightFolder.add(spotLight, 'decay').min(0).max(5).step(0.1)
spotLightFolder.add(spotLight.position, 'x').min(-5).max(5).step(0.1)
spotLightFolder.add(spotLight.position, 'y').min(-5).max(5).step(0.1)
spotLightFolder.add(spotLight.position, 'z').min(-5).max(5).step(0.1)
spotLightFolder.add(spotLight.target.position, 'x').min(-5).max(5).step(0.1)
spotLightFolder.add(spotLight.target.position, 'y').min(-5).max(5).step(0.1)
spotLightFolder.add(spotLight.target.position, 'z').min(-5).max(5).step(0.1)

/**
 * Objects
 */
// Material
const material = new THREE.MeshStandardMaterial()
material.roughness = 0.4

// Objects
const diamond = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.5, 0),
    material
)
diamond.position.x = - 1.5

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(0.75, 0.75, 0.75),
    material
)

const torus = new THREE.Mesh(
    new THREE.TorusGeometry(0.3, 0.2, 32, 64),
    material
)
torus.position.x = 1.5

const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(5, 5),
    material
)
plane.rotation.x = - Math.PI * 0.5
plane.position.y = - 0.65

scene.add(diamond, cube, torus, plane)

/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update objects
    diamond.rotation.y = 0.1 * elapsedTime
    cube.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime

    diamond.rotation.x = 0.15 * elapsedTime
    cube.rotation.x = 0.15 * elapsedTime
    torus.rotation.x = 0.15 * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
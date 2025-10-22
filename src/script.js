import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RectAreaLightHelper } from 'three/examples/jsm/helpers/RectAreaLightHelper.js'

/**
 * Base
 */

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Lights
 */
// 1. Ambient Light - Creates uniform omnidirectional light
const ambientLight = new THREE.AmbientLight(0x4a90e2, 0.2)
scene.add(ambientLight)

// 2. Directional Light - Simulates sunlight (parallel light rays)
const directionalLight = new THREE.DirectionalLight(0xe74c3c, 0.4)
directionalLight.position.set(1, 0.25, 0)
scene.add(directionalLight)

// 3. Hemisphere Light - Combines sky and ground colors
const hemisphereLight = new THREE.HemisphereLight(0x9b59b6, 0x2ecc71, 0.3)
scene.add(hemisphereLight)

// 4. Point Light - Emits light uniformly in all directions
const pointLight = new THREE.PointLight(0xf39c12, 0.6, 10, 2)
pointLight.position.set(1, -0.5, 1)
scene.add(pointLight)

// 5. Rect Area Light - Simulates soft, rectangular light
const rectAreaLight = new THREE.RectAreaLight(0xe67e22, 2, 1, 1)
rectAreaLight.position.set(-1.5, 0, 1.5)
rectAreaLight.lookAt(new THREE.Vector3())
scene.add(rectAreaLight)

// 6. Spot Light - Produces a cone of light
const spotLight = new THREE.SpotLight(0x1abc9c, 0.5, 10, Math.PI * 0.1, 0.25, 1)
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
 * Objects
 */
// Material
const material = new THREE.MeshStandardMaterial()
material.roughness = 0.4

// Objects
const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1, 8),
    material
)
cone.position.x = - 1.5

const pyramid = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 0.75, 4),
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

scene.add(cone, pyramid, torus, plane)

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
    cone.rotation.y = 0.1 * elapsedTime
    pyramid.rotation.y = 0.1 * elapsedTime
    torus.rotation.y = 0.1 * elapsedTime

    cone.rotation.x = 0.15 * elapsedTime
    pyramid.rotation.x = 0.15 * elapsedTime
    torus.rotation.x = 0.15 * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
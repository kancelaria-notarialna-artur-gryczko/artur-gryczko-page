import { useEffect, type RefObject } from 'react'
import { sealShapes } from './sealShapes.ts'

const { pivot, arm } = sealShapes

/** How far the beam leans when the pointer is at the edge of the logo, in degrees. */
const LEAN = 8

/** Speed that a tap gives to the beam, in degrees per second. */
const PUSH = 72

/**
 * Tips the scale in the logo towards the pointer, only while the pointer is over the logo.
 * A tap on a touch screen makes it swing once.
 */
export function useScaleMotion(ref: RefObject<SVGSVGElement | null>) {
  useEffect(() => {
    const svg = ref.current
    const beam = svg?.querySelector('[data-part="beam"]')
    const pans = svg?.querySelectorAll('[data-part="pan"]')
    if (!svg || !beam || !pans) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let target = 0
    let angle = 0
    let speed = 0
    let swing = 0
    let swingSpeed = 0
    let released = true
    let frame = 0
    let time = 0

    function draw() {
      const radians = (angle * Math.PI) / 180
      beam!.setAttribute('transform', `translate(0 ${pivot}) rotate(${angle.toFixed(3)})`)
      pans!.forEach((pan, index) => {
        // The pans follow the ends of the beam, but keep hanging down.
        const reach = index === 0 ? -arm : arm
        const x = reach * Math.cos(radians)
        const y = pivot + reach * Math.sin(radians)
        pan.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${swing.toFixed(2)})`)
      })
    }

    function step(now: number) {
      const seconds = Math.min(0.032, (now - time) / 1000)
      time = now
      // After the pointer leaves, stronger damping brings the scale to rest.
      speed += ((target - angle) * 20 - speed * (released ? 6 : 2.1)) * seconds
      angle += speed * seconds
      swingSpeed += ((-speed * 0.2 - swing) * 42 - swingSpeed * (released ? 9 : 3)) * seconds
      swing += swingSpeed * seconds

      const moving = Math.abs(speed) + Math.abs(target - angle) + Math.abs(swingSpeed) + Math.abs(swing) > 0.05
      if (!moving) {
        angle = target
        speed = swing = swingSpeed = 0
      }
      draw()
      frame = moving ? requestAnimationFrame(step) : 0
    }

    function wake() {
      if (frame) return
      time = performance.now()
      frame = requestAnimationFrame(step)
    }

    function onMove({ pointerType, clientX }: PointerEvent) {
      if (pointerType === 'touch' || reducedMotion.matches) return
      const { left, width } = svg!.getBoundingClientRect()
      released = false
      target = Math.max(-1, Math.min(1, ((clientX - left) / width) * 2 - 1)) * LEAN
      wake()
    }

    function onLeave({ pointerType }: PointerEvent) {
      if (pointerType === 'touch') return
      released = true
      target = 0
      wake()
    }

    function onTap({ pointerType }: PointerEvent) {
      if (pointerType !== 'touch' || reducedMotion.matches) return
      released = false
      speed += PUSH
      wake()
    }

    svg.addEventListener('pointermove', onMove)
    svg.addEventListener('pointerleave', onLeave)
    svg.addEventListener('pointerup', onTap)
    return () => {
      cancelAnimationFrame(frame)
      svg.removeEventListener('pointermove', onMove)
      svg.removeEventListener('pointerleave', onLeave)
      svg.removeEventListener('pointerup', onTap)
    }
  }, [ref])
}

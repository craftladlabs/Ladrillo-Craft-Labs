import React, {
    startTransition,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    type CSSProperties,
} from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"
import {
    cubicBezier,
    motion,
    useMotionValue,
    useMotionValueEvent,
    useTransform,
} from "framer-motion"

type ResponsiveImage = {
    src: string
    srcSet?: string
    alt?: string
}

type EasingName = "linear" | "smooth" | "soft" | "dramatic"
type MaskType = "svg" | "text"
type MediaType = "image" | "video"

type MaskFont = CSSProperties & {
    fontFamily?: string
    fontSize?: string | number
    fontWeight?: string | number
    fontStyle?: string
    letterSpacing?: string | number
}

interface FluidMaskRevealProps {
    mediaType?: MediaType
    image?: ResponsiveImage
    videoFile?: string
    videoPoster?: ResponsiveImage
    videoAutoPlay?: boolean
    videoLoop?: boolean
    videoMuted?: boolean
    videoControls?: boolean
    videoPlaybackRate?: number
    altText?: string
    background?: string
    borderRadius?: number
    imagePositionX?: number
    imagePositionY?: number
    imageZoom?: number
    maskType?: MaskType
    maskText?: string
    maskFont?: MaskFont
    textAutoFit?: boolean
    textPadding?: number
    textPositionX?: number
    textPositionY?: number
    maskFile?: string
    maskStartScale?: number
    maskEndScale?: number
    maskPositionX?: number
    maskPositionY?: number
    revealStart?: number
    revealEnd?: number
    scrollDistance?: number
    scrollStartOffset?: number
    easing?: EasingName
    previewProgress?: number
    reducedMotionRevealed?: boolean
    enableFluid?: boolean
    fluidStrength?: number
    fluidRadius?: number
    fluidWave?: number
    chromaticSplit?: number
    pointerSmoothing?: number
    velocityDecay?: number
    renderQuality?: number
    style?: CSSProperties
}

const DEFAULT_IMAGE: ResponsiveImage = {
    src: "https://robindelaporte.fr/codepen/bg3.jpg",
    alt: "Abstract architectural photograph",
}

const DEFAULT_VIDEO =
    "https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4"

const MASK_PATHS = [
    "M108.7,155.2l24.8,23.3c-2.1,3.1-4.9,6.2-8.3,9.2c-10.2,8.8-26.2,16.4-48.5,16.4C33.4,204.1,1,174.8,1,131.2c0-43.3,32.4-72.6,75.7-72.6c29.8,0,48.4,13.2,56.8,25.5l-28.7,26.7c-5.5-8-14.3-13.2-26.1-13.2c-18.3,0-32.4,12.6-32.4,33.6c0,3.7,0.4,7.2,1.3,10.4c1.5,5.9,4.4,10.8,8.2,14.5c5,4.9,11.6,8,19.1,8.7c1.2,0.1,2.5,0.2,3.8,0.2c10.5,0,18.7-4.6,24.2-11.1c0.7-0.8,1.3-1.6,1.8-2.4L108.7,155.2z",
    "M239.9,59.4v42.5c-2.6-0.6-6.3-1.2-10.9-1.2c-11.5,0-26.7,4.9-32.4,12.6v88.3h-44.2V63.1h44.2V80C205.8,68.8,223.3,59.4,239.9,59.4z",
    "M381.7,181.7c-9.3,9.7-21.1,16.9-34.5,20.4l0.7-0.1L381.7,181.7z",
    "M539.8,92.8c-8.7-26-34.4-34.1-61.4-34.1c-21.2,0-45,6.3-62.8,21.5l7.2,12.6l8.6,15.2c11.2-9.5,25.5-14.6,39.3-14.6c17.8,0,28.1,8,28.1,20.1v16.6c-8.3-10.3-24.7-16.1-43-16.1c-7.1,0-14.8,1.2-21.9,4.1c-14,5.7-25.7,18-25.7,40.3c0,24.8,16.7,39,34.1,43.8c0.7,0.2,1.4,0.4,2.1,0.5c3.8,0.9,7.7,1.3,11.4,1.3c4.3,0,8.5-0.4,12.5-1.2c1.8-0.3,3.5-0.7,5.2-1.2c10.6-2.8,19.6-8.1,25.2-14.9v13.8h44.1V114C542.9,105.9,541.8,98.8,539.8,92.8zM498.8,165.1c-4.6,6.6-14.9,10-24.7,10c-11.8,0-22.1-5.2-22.1-16.1c0-10.9,10.3-16.1,22.1-16.1c9.8,0,20.1,3.4,24.7,9.8V165.1z",
    "M605.3,201.1c-5.9-2.5-10.7-6.2-14.1-11.1C595.1,194.7,599.9,198.5,605.3,201.1z",
    "M656.2,101.5h-28.1v19.6c-1.4-0.1-2.8-0.2-4.2-0.2c-18.2,0-33.7,11.5-39.6,27.5v-46.9h-22.9V63.1h22.9V25.2h43.9v37.9h28.1V101.5z",
    "M660.2,195.9c-2.8,2.6-6.9,4.9-12.4,6.6c-5.1,1.5-11.3,2.5-18.7,2.6c12-1.5,22.4-7.9,29.1-17.2L660.2,195.9z",
    "M725.5,26.2c0,14-11.2,25.5-25.2,25.5s-25.2-11.5-25.2-25.5S686.3,1,700.3,1S725.5,12.2,725.5,26.2z",
    "M939.8,116.6c1.4-8,6.3-18.3,18-22.2c3-1,6.5-1.6,10.4-1.6c20.3,0,27.5,14.1,28.7,23.8H939.8zM968.2,204l2,0c21.2,0,44.1-6,57.9-18.4l-18.6-27.5c-7.7,7.5-24.6,11.8-34.4,11.8c-20.1,0-32.1-11.8-34.7-24.7h98.6v-9.5c0-47-29.8-77.2-70.8-77.2c-28.1,0-50.7,13.6-63.2,34.1c-2,3.3-3.8,6.8-5.2,10.5c-3.4,8.6-5.3,18-5.3,27.9c0,44.3,31.8,71.9,73.5,72.8L968.2,204z",
    "M395.3,135.8c0-10-1.3-19.2-3.8-27.5c-1.7-5.6-3.9-10.8-6.6-15.5c-12.1-21.6-33.9-34.1-60.4-34.1c-9.1,0-17.7,1.4-25.5,4.1c-25.9,11.5-43.9,37.5-43.9,67.8c0,37.8,28.1,69,64.5,73.5c3,0.4,6,0.5,9,0.5c6.4,0,12.7-0.8,18.6-2.4c13.3-3.5,25.2-10.7,34.5-20.4l-15.9-23.5c-7.7,7.5-24.7,11.8-34.4,11.8c-20.1,0-32.1-11.8-34.7-24.7h98.6V135.8zM296.1,116.6c1.7-10,9.2-23.8,28.4-23.8c6.4,0,11.5,1.4,15.5,3.6c8.7,4.8,12.4,13.5,13.1,20.2H296.1z",
    "M658.1,187.8c-6.7,9.3-17.1,15.8-29.1,17.2h0c-1.7,0.2-3.4,0.3-5.2,0.3c-6.6,0-12.9-1.5-18.5-4.2c-5.5-2.7-10.3-6.5-14.1-11.1c0,0,0,0,0-0.1c-4.6-6.5-7-15.1-7-25.6v-15.9c6-16.1,21.4-27.5,39.6-27.5c1.4,0,2.8,0.1,4.2,0.2V152c0,7.1,3.6,12.6,9.8,13.8c0.8,0.1,1.6,0.2,2.5,0.2c4.9,0,9.7-1.7,11.2-3.4l1.9,7.4L658.1,187.8z",
]

const MASK_POLYGONS = [
    "891.5,63.1 879.4,93.8 873.7,108.5 837,201.6 790,201.6 760.2,125.9 747.6,93.8 735.6,63.1 782,63.1 792.9,93.8 802.1,119.5 813.2,150.9 825.8,115.8 833.8,93.8 844.8,63.1",
    "678.2,201.4 678.2,63.1 722.3,63.1 722.3,201.4",
]

const VERTEX_SHADER = `
attribute vec2 aPosition;
varying vec2 vUv;

void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAGMENT_SHADER = `
precision highp float;

uniform sampler2D uImage;
uniform vec2 uResolution;
uniform vec2 uImageResolution;
uniform vec2 uImagePosition;
uniform float uImageZoom;
uniform vec2 uPointer;
uniform vec2 uVelocity;
uniform float uTime;
uniform float uStrength;
uniform float uRadius;
uniform float uWave;
uniform float uChromatic;

varying vec2 vUv;

vec2 coverUv(vec2 uv) {
    float canvasAspect = uResolution.x / max(uResolution.y, 1.0);
    float imageAspect = uImageResolution.x / max(uImageResolution.y, 1.0);
    vec2 scale = vec2(1.0);

    if (canvasAspect > imageAspect) {
        scale.y = imageAspect / canvasAspect;
    } else {
        scale.x = canvasAspect / imageAspect;
    }

    // scale is the visible part of the source texture. Dividing it by a
    // zoom >= 1 keeps the original aspect ratio while cropping more of the
    // image, exactly like CSS object-fit: cover + transform: scale().
    scale /= max(uImageZoom, 1.0);
    return uv * scale + (1.0 - scale) * uImagePosition;
}

void main() {
    vec2 delta = vUv - uPointer;
    delta.x *= uResolution.x / max(uResolution.y, 1.0);
    float distanceToPointer = length(delta);
    float radius = max(uRadius, 0.001);
    float falloff = exp(-3.2 * pow(distanceToPointer / radius, 2.0));
    float speed = min(length(uVelocity) * 14.0, 1.5);
    float ripple = sin(distanceToPointer * 42.0 - uTime * 0.012);
    float waveMix = mix(1.0, 0.72 + ripple * 0.28, uWave);
    vec2 direction = normalize(delta + vec2(0.00001));
    vec2 flow = uVelocity * falloff * uStrength * waveMix;
    flow += direction * ripple * falloff * speed * uStrength * 0.18 * uWave;

    vec2 uv = coverUv(vUv - flow);
    vec2 split = flow * uChromatic;
    float red = texture2D(uImage, uv - split).r;
    float green = texture2D(uImage, uv).g;
    float blue = texture2D(uImage, uv + split).b;

    gl_FragColor = vec4(red, green, blue, 1.0);
}
`

function clamp(value: number, min: number, max: number) {
    return Math.min(max, Math.max(min, value))
}

// Framer may unmount and remount a page during client-side navigation. Keep
// each page's normal-flow origin alive across those remounts so a sticky mask
// does not adopt the restored scroll position as its new starting point.
const scrollOriginByRoute = new Map<string, number>()

function createShader(gl: WebGLRenderingContext, type: number, source: string) {
    const shader = gl.createShader(type)
    if (!shader) throw new Error("Unable to create WebGL shader")
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        const message =
            gl.getShaderInfoLog(shader) || "Shader compilation failed"
        gl.deleteShader(shader)
        throw new Error(message)
    }
    return shader
}

function useReducedMotionPreference() {
    const [reduced, setReduced] = useState(false)

    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return
        const query = window.matchMedia("(prefers-reduced-motion: reduce)")
        const update = () => startTransition(() => setReduced(query.matches))
        update()
        query.addEventListener?.("change", update)
        return () => query.removeEventListener?.("change", update)
    }, [])

    return reduced
}

function createBuiltInMask() {
    const paths = MASK_PATHS.map((d) => `<path d="${d}"/>`).join("")
    const polygons = MASK_POLYGONS.map(
        (points) => `<polygon points="${points}"/>`
    ).join("")
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1040 205.1" fill="white" fill-rule="evenodd" clip-rule="evenodd">${paths}${polygons}</svg>`
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

function cssLengthToPixels(
    value: string | number | undefined,
    fontSize: number,
    fallback: number
) {
    if (typeof value === "number") return value
    if (!value) return fallback
    const numeric = Number.parseFloat(value)
    if (!Number.isFinite(numeric)) return fallback
    if (value.endsWith("rem")) return numeric * 16
    if (value.endsWith("em")) return numeric * fontSize
    if (value.endsWith("%")) return (numeric / 100) * fontSize
    return numeric
}

function getEasing(name: EasingName) {
    if (name === "linear") return (value: number) => value
    if (name === "soft") return cubicBezier(0.22, 1, 0.36, 1)
    if (name === "dramatic") return cubicBezier(0.87, 0, 0.13, 1)
    return cubicBezier(0.65, 0, 0.35, 1)
}

function isSafariBrowser() {
    if (typeof navigator === "undefined") return false
    const userAgent = navigator.userAgent
    return (
        /Safari/i.test(userAgent) &&
        !/(Chrome|Chromium|CriOS|Edg|OPR|Android)/i.test(userAgent)
    )
}

/**
 * Fluid Text / SVG Mask Reveal
 *
 * Put the component in a tall parent and make the instance Sticky in Framer.
 * The selected mask expands with page scroll until the image is fully revealed.
 *
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 760
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 */
export default function FluidMaskReveal(props: FluidMaskRevealProps) {
    const {
        mediaType = "image",
        image = DEFAULT_IMAGE,
        videoFile = DEFAULT_VIDEO,
        videoPoster,
        videoAutoPlay = true,
        videoLoop = true,
        videoMuted = true,
        videoControls = false,
        videoPlaybackRate = 1,
        altText = "",
        background = "#FFFFFF",
        borderRadius = 0,
        imagePositionX = 50,
        imagePositionY = 50,
        imageZoom = 100,
        maskType = "svg",
        maskText = "Creative",
        maskFont = {
            fontFamily: "Arial, sans-serif",
            fontSize: "180px",
            fontWeight: 800,
            fontStyle: "normal",
            letterSpacing: "-0.04em",
            lineHeight: "1em",
        },
        textAutoFit = true,
        textPadding = 8,
        textPositionX = 50,
        textPositionY = 50,
        maskFile = "",
        maskStartScale = 90,
        maskEndScale = 5000,
        maskPositionX = 50,
        maskPositionY = 50,
        revealStart = 0,
        revealEnd = 1,
        scrollDistance = 150,
        scrollStartOffset = 0,
        easing = "smooth",
        previewProgress = 0,
        reducedMotionRevealed = true,
        enableFluid = true,
        fluidStrength = 0.12,
        fluidRadius = 0.28,
        fluidWave = 0.65,
        chromaticSplit = 0.8,
        pointerSmoothing = 0.78,
        velocityDecay = 0.92,
        renderQuality = 1.5,
        style,
    } = props

    const renderTarget = RenderTarget.current()
    const isStatic =
        renderTarget === RenderTarget.canvas ||
        renderTarget === RenderTarget.export ||
        renderTarget === RenderTarget.thumbnail
    const prefersReducedMotion = useReducedMotionPreference()
    const motionDisabled = isStatic || prefersReducedMotion
    const useWebGL =
        !isStatic && enableFluid && !(mediaType === "video" && videoControls)

    const rootRef = useRef<HTMLDivElement>(null)
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [maskAreaSize, setMaskAreaSize] = useState({
        width: 1200,
        height: 760,
    })
    const safari = isSafariBrowser()
    const progress = useMotionValue(0)
    const easedProgress = useTransform(progress, [0, 1], [0, 1], {
        ease: getEasing(easing),
        clamp: true,
    })
    const maskSize = useTransform(easedProgress, (value) => {
        let endScale = maskEndScale

        if (safari) {
            // WebKit distorts very large percentage masks once their rasterized
            // surface exceeds its texture limit. Keep the largest side below a
            // safe bound while preserving the full scroll duration.
            const largestSide = Math.max(
                1,
                maskAreaSize.width,
                maskAreaSize.height
            )
            const safeEndScale = (12000 / largestSide) * 100
            endScale = Math.max(
                maskStartScale,
                Math.min(maskEndScale, safeEndScale)
            )
        }

        const size = maskStartScale + (endScale - maskStartScale) * value

        if (safari && maskType === "text") {
            // Explicit width and height avoid Safari resolving the animated
            // second axis from `auto` with a different scale.
            const scale = size / 100
            return `${maskAreaSize.width * scale}px ${maskAreaSize.height * scale}px`
        }

        if (safari && maskType === "svg" && !maskFile) {
            const width = (maskAreaSize.width * size) / 100
            const height = width / (1040 / 205.1)
            return `${width}px ${height}px`
        }

        return `${size}% auto`
    })

    const [maskComplete, setMaskComplete] = useState(false)
    const maskCompleteRef = useRef(false)
    const [webglFailed, setWebglFailed] = useState(false)
    const [textMaskDataUrl, setTextMaskDataUrl] = useState("")

    useMotionValueEvent(easedProgress, "change", (value) => {
        const complete = value >= 0.998
        if (complete === maskCompleteRef.current) return
        maskCompleteRef.current = complete
        startTransition(() => setMaskComplete(complete))
    })

    useEffect(() => {
        if (!motionDisabled) return
        const staticProgress = prefersReducedMotion
            ? reducedMotionRevealed
                ? 1
                : 0
            : previewProgress / 100
        progress.set(clamp(staticProgress, 0, 1))
    }, [
        motionDisabled,
        prefersReducedMotion,
        previewProgress,
        reducedMotionRevealed,
        progress,
    ])

    useLayoutEffect(() => {
        if (typeof ResizeObserver === "undefined") return
        const root = rootRef.current
        if (!root) return

        const updateMaskAreaSize = () => {
            const rect = root.getBoundingClientRect()
            const width = Math.max(1, rect.width)
            const height = Math.max(1, rect.height)
            setMaskAreaSize((current) =>
                Math.abs(current.width - width) < 0.5 &&
                Math.abs(current.height - height) < 0.5
                    ? current
                    : { width, height }
            )
        }

        const resizeObserver = new ResizeObserver(updateMaskAreaSize)
        resizeObserver.observe(root)
        updateMaskAreaSize()

        return () => resizeObserver.disconnect()
    }, [])

    useLayoutEffect(() => {
        if (typeof window === "undefined" || motionDisabled) return
        const root = rootRef.current
        if (!root) return

        let frame = 0
        let settleFrame = 0
        let disposed = false
        const originKey = window.location.pathname
        const cachedOrigin = scrollOriginByRoute.get(originKey)
        let documentTop = cachedOrigin ?? 0
        let hasOrigin = cachedOrigin !== undefined

        const update = () => {
            frame = 0
            if (disposed) return
            const viewport = window.innerHeight
            const start = documentTop - (scrollStartOffset * viewport) / 100
            const distance = Math.max(1, (scrollDistance * viewport) / 100)
            const raw = clamp((window.scrollY - start) / distance, 0, 1)
            const range = Math.max(0.001, revealEnd - revealStart)
            progress.set(clamp((raw - revealStart) / range, 0, 1))
        }

        const readLayoutTop = () => {
            let top = 0
            let node: HTMLElement | null = root
            while (node) {
                top += node.offsetTop
                node = node.offsetParent as HTMLElement | null
            }
            return top
        }

        const measure = () => {
            if (disposed) return

            // At the top of the page offsetTop is the true normal-flow
            // position. While sticky is active we retain that known origin;
            // remeasuring then can make documentTop move together with scrollY.
            if (!hasOrigin || window.scrollY <= 1) {
                documentTop = readLayoutTop()
                scrollOriginByRoute.set(originKey, documentTop)
                hasOrigin = true
            }
            update()
        }

        const schedule = () => {
            if (frame || disposed) return
            frame = requestAnimationFrame(update)
        }

        const syncAfterNavigation = () => {
            schedule()
            cancelAnimationFrame(settleFrame)
            settleFrame = requestAnimationFrame(() => {
                settleFrame = requestAnimationFrame(update)
            })
        }

        measure()
        syncAfterNavigation()

        const layoutObserver = new ResizeObserver(measure)
        layoutObserver.observe(document.documentElement)

        const intersectionObserver = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                syncAfterNavigation()
            }
        })
        intersectionObserver.observe(root)

        window.addEventListener("scroll", schedule, { passive: true })
        window.addEventListener("resize", measure, { passive: true })
        window.addEventListener("pageshow", syncAfterNavigation)
        window.addEventListener("popstate", syncAfterNavigation)
        window.addEventListener("load", measure)
        document.fonts?.ready.then(measure).catch(() => {})

        return () => {
            disposed = true
            cancelAnimationFrame(frame)
            cancelAnimationFrame(settleFrame)
            layoutObserver.disconnect()
            intersectionObserver.disconnect()
            window.removeEventListener("scroll", schedule)
            window.removeEventListener("resize", measure)
            window.removeEventListener("pageshow", syncAfterNavigation)
            window.removeEventListener("popstate", syncAfterNavigation)
            window.removeEventListener("load", measure)
        }
    }, [
        motionDisabled,
        progress,
        revealEnd,
        revealStart,
        scrollDistance,
        scrollStartOffset,
    ])

    useLayoutEffect(() => {
        if (maskType !== "text" || typeof document === "undefined") return
        const root = rootRef.current
        if (!root) return

        let active = true
        let frame = 0
        let generation = 0

        const renderTextMask = async () => {
            const currentGeneration = ++generation
            const rect = root.getBoundingClientRect()
            const width = Math.max(1, Math.round(rect.width))
            const height = Math.max(1, Math.round(rect.height))
            const word = maskText.trim() || "Creative"
            const family = String(maskFont.fontFamily || "Arial, sans-serif")
            const weight = String(maskFont.fontWeight || 800)
            const fontStyle = String(maskFont.fontStyle || "normal")
            let fontSize = Math.max(
                1,
                cssLengthToPixels(maskFont.fontSize, 16, 180)
            )

            try {
                await document.fonts?.load(
                    `${fontStyle} ${weight} ${fontSize}px ${family}`,
                    word
                )
            } catch {
                // The canvas still renders with the browser fallback font.
            }
            if (!active || currentGeneration !== generation) return

            const maxDimension = Math.max(width, height)
            const pixelRatio = Math.max(
                1,
                Math.min(
                    2,
                    window.devicePixelRatio || 1,
                    4096 / Math.max(1, maxDimension)
                )
            )
            const canvas = document.createElement("canvas")
            canvas.width = Math.max(1, Math.round(width * pixelRatio))
            canvas.height = Math.max(1, Math.round(height * pixelRatio))
            const context = canvas.getContext("2d")
            if (!context) return
            context.scale(pixelRatio, pixelRatio)

            const setFont = (size: number) => {
                context.font = `${fontStyle} ${weight} ${size}px ${family}`
            }
            const getLetterSpacing = (size: number) =>
                cssLengthToPixels(maskFont.letterSpacing, size, 0)
            const measureWidth = (size: number) => {
                setFont(size)
                const characters = Array.from(word)
                return (
                    context.measureText(word).width +
                    getLetterSpacing(size) * Math.max(0, characters.length - 1)
                )
            }

            if (textAutoFit) {
                const padding = clamp(textPadding, 0, 45) / 100
                const availableWidth = width * (1 - padding * 2)
                const availableHeight = height * (1 - padding * 2)
                const measuredWidth = Math.max(1, measureWidth(fontSize))
                const measuredHeight = Math.max(1, fontSize)
                const fitScale = Math.min(
                    availableWidth / measuredWidth,
                    availableHeight / measuredHeight
                )
                fontSize = Math.max(1, fontSize * fitScale)
            }

            setFont(fontSize)
            context.fillStyle = "#FFFFFF"
            context.textBaseline = "middle"
            context.textAlign = "left"

            const characters = Array.from(word)
            const letterSpacing = getLetterSpacing(fontSize)
            const totalWidth =
                context.measureText(word).width +
                letterSpacing * Math.max(0, characters.length - 1)
            let x = (width * textPositionX) / 100 - totalWidth / 2
            const y = (height * textPositionY) / 100

            if (Math.abs(letterSpacing) < 0.01) {
                context.textAlign = "center"
                context.fillText(word, (width * textPositionX) / 100, y)
            } else {
                for (const character of characters) {
                    context.fillText(character, x, y)
                    x += context.measureText(character).width + letterSpacing
                }
            }

            const nextUrl = canvas.toDataURL("image/png")
            if (active && currentGeneration === generation) {
                startTransition(() => setTextMaskDataUrl(nextUrl))
            }
        }

        const scheduleRender = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => void renderTextMask())
        }
        const resizeObserver = new ResizeObserver(scheduleRender)
        resizeObserver.observe(root)
        scheduleRender()

        return () => {
            active = false
            generation += 1
            cancelAnimationFrame(frame)
            resizeObserver.disconnect()
        }
    }, [
        maskFont.fontFamily,
        maskFont.fontSize,
        maskFont.fontStyle,
        maskFont.fontWeight,
        maskFont.letterSpacing,
        maskText,
        maskType,
        textAutoFit,
        textPadding,
        textPositionX,
        textPositionY,
    ])

    const builtInMask = useMemo(createBuiltInMask, [])
    const svgMaskImage = maskFile
        ? `url("${maskFile}")`
        : `url("${builtInMask}")`
    const maskImage =
        maskType === "text"
            ? textMaskDataUrl
                ? `url("${textMaskDataUrl}")`
                : "linear-gradient(transparent, transparent)"
            : svgMaskImage
    const imageSrc = image?.src || DEFAULT_IMAGE.src
    const videoSrc = videoFile || DEFAULT_VIDEO
    const mediaSrc = mediaType === "video" ? videoSrc : imageSrc
    const mediaAlt =
        altText || (mediaType === "video" ? videoPoster?.alt : image?.alt) || ""

    useEffect(() => {
        if (typeof window === "undefined" || !useWebGL || !mediaSrc) return

        const canvas = canvasRef.current
        const root = rootRef.current
        if (!canvas || !root) return

        const gl = canvas.getContext("webgl", {
            alpha: true,
            antialias: false,
            premultipliedAlpha: false,
            powerPreference: "high-performance",
        })
        if (!gl) {
            setWebglFailed(true)
            return
        }

        let frame = 0
        let disposed = false
        let visible = true
        let imageWidth = 1
        let imageHeight = 1

        const pointer = { x: -10, y: -10 }
        const pointerTarget = { x: -10, y: -10 }
        const velocity = { x: 0, y: 0 }
        const velocityTarget = { x: 0, y: 0 }
        let lastPointer = { x: 0, y: 0 }
        let lastPointerTime = performance.now()

        let vertexShader: WebGLShader | null = null
        let fragmentShader: WebGLShader | null = null
        let program: WebGLProgram | null = null
        let buffer: WebGLBuffer | null = null
        let texture: WebGLTexture | null = null
        let sourceVideo: HTMLVideoElement | null = null
        let textureUploadFailed = false

        try {
            vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER)
            fragmentShader = createShader(
                gl,
                gl.FRAGMENT_SHADER,
                FRAGMENT_SHADER
            )
            program = gl.createProgram()
            if (!program) throw new Error("Unable to create WebGL program")
            gl.attachShader(program, vertexShader)
            gl.attachShader(program, fragmentShader)
            gl.linkProgram(program)
            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                throw new Error(
                    gl.getProgramInfoLog(program) || "WebGL link failed"
                )
            }

            buffer = gl.createBuffer()
            gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
            gl.bufferData(
                gl.ARRAY_BUFFER,
                new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
                gl.STATIC_DRAW
            )

            gl.useProgram(program)
            const positionLocation = gl.getAttribLocation(program, "aPosition")
            gl.enableVertexAttribArray(positionLocation)
            gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0)

            texture = gl.createTexture()
            gl.activeTexture(gl.TEXTURE0)
            gl.bindTexture(gl.TEXTURE_2D, texture)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
            gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1)
        } catch (error) {
            console.warn("FluidMaskReveal: WebGL setup failed", error)
            setWebglFailed(true)
            return
        }

        const getUniform = (name: string) =>
            program ? gl.getUniformLocation(program, name) : null
        const uniforms = {
            image: getUniform("uImage"),
            resolution: getUniform("uResolution"),
            imageResolution: getUniform("uImageResolution"),
            imagePosition: getUniform("uImagePosition"),
            imageZoom: getUniform("uImageZoom"),
            pointer: getUniform("uPointer"),
            velocity: getUniform("uVelocity"),
            time: getUniform("uTime"),
            strength: getUniform("uStrength"),
            radius: getUniform("uRadius"),
            wave: getUniform("uWave"),
            chromatic: getUniform("uChromatic"),
        }

        gl.uniform1i(uniforms.image, 0)

        const resize = () => {
            const rect = root.getBoundingClientRect()
            const dpr = clamp(renderQuality, 0.5, 2.5)
            const width = Math.max(1, Math.round(rect.width * dpr))
            const height = Math.max(1, Math.round(rect.height * dpr))
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width
                canvas.height = height
                gl.viewport(0, 0, width, height)
            }
        }

        const onPointerMove = (event: PointerEvent) => {
            const rect = root.getBoundingClientRect()
            if (!rect.width || !rect.height) return
            const now = performance.now()
            const x = clamp((event.clientX - rect.left) / rect.width, 0, 1)
            const y = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1)
            const dt = Math.max(8, now - lastPointerTime)
            velocityTarget.x = ((x - lastPointer.x) / dt) * 16.67
            velocityTarget.y = ((y - lastPointer.y) / dt) * 16.67
            pointerTarget.x = x
            pointerTarget.y = y
            lastPointer = { x, y }
            lastPointerTime = now
        }

        const onPointerEnter = (event: PointerEvent) => {
            const rect = root.getBoundingClientRect()
            const x = clamp((event.clientX - rect.left) / rect.width, 0, 1)
            const y = clamp(1 - (event.clientY - rect.top) / rect.height, 0, 1)
            pointer.x = pointerTarget.x = x
            pointer.y = pointerTarget.y = y
            lastPointer = { x, y }
            lastPointerTime = performance.now()
            if (sourceVideo && videoAutoPlay && sourceVideo.paused) {
                void sourceVideo.play().catch(() => undefined)
            }
        }

        const onPointerLeave = () => {
            pointerTarget.x = -10
            pointerTarget.y = -10
            velocityTarget.x = 0
            velocityTarget.y = 0
        }

        const onPointerDown = () => {
            if (!sourceVideo || videoAutoPlay) return
            if (sourceVideo.paused) {
                void sourceVideo.play().catch(() => undefined)
            } else {
                sourceVideo.pause()
            }
        }

        root.addEventListener("pointermove", onPointerMove, { passive: true })
        root.addEventListener("pointerenter", onPointerEnter, { passive: true })
        root.addEventListener("pointerleave", onPointerLeave, { passive: true })
        root.addEventListener("pointerdown", onPointerDown, { passive: true })

        const resizeObserver = new ResizeObserver(resize)
        resizeObserver.observe(root)
        const intersectionObserver = new IntersectionObserver((entries) => {
            visible = entries[0]?.isIntersecting ?? true
            if (!sourceVideo) return
            if (!visible) {
                sourceVideo.pause()
            } else if (videoAutoPlay) {
                void sourceVideo.play().catch(() => undefined)
            }
        })
        intersectionObserver.observe(root)

        const render = (time: number) => {
            if (disposed) return
            frame = requestAnimationFrame(render)
            if (!visible || !program) return

            resize()
            const follow = clamp(1 - pointerSmoothing, 0.02, 1)
            pointer.x += (pointerTarget.x - pointer.x) * follow
            pointer.y += (pointerTarget.y - pointer.y) * follow
            velocity.x += (velocityTarget.x - velocity.x) * follow
            velocity.y += (velocityTarget.y - velocity.y) * follow
            velocityTarget.x *= clamp(velocityDecay, 0, 0.999)
            velocityTarget.y *= clamp(velocityDecay, 0, 0.999)

            gl.useProgram(program)
            if (
                sourceVideo &&
                sourceVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
                texture &&
                !textureUploadFailed
            ) {
                try {
                    gl.bindTexture(gl.TEXTURE_2D, texture)
                    gl.texImage2D(
                        gl.TEXTURE_2D,
                        0,
                        gl.RGBA,
                        gl.RGBA,
                        gl.UNSIGNED_BYTE,
                        sourceVideo
                    )
                } catch (error) {
                    textureUploadFailed = true
                    console.warn("FluidMaskReveal: video texture failed", error)
                    startTransition(() => setWebglFailed(true))
                }
            }
            gl.uniform2f(uniforms.resolution, canvas.width, canvas.height)
            gl.uniform2f(uniforms.imageResolution, imageWidth, imageHeight)
            gl.uniform2f(
                uniforms.imagePosition,
                imagePositionX / 100,
                imagePositionY / 100
            )
            gl.uniform1f(uniforms.imageZoom, Math.max(1, imageZoom / 100))
            gl.uniform2f(uniforms.pointer, pointer.x, pointer.y)
            gl.uniform2f(uniforms.velocity, velocity.x, velocity.y)
            gl.uniform1f(uniforms.time, time)
            gl.uniform1f(uniforms.strength, fluidStrength)
            gl.uniform1f(uniforms.radius, fluidRadius)
            gl.uniform1f(uniforms.wave, fluidWave)
            gl.uniform1f(uniforms.chromatic, chromaticSplit)
            gl.drawArrays(gl.TRIANGLES, 0, 6)
        }

        if (mediaType === "video") {
            sourceVideo = document.createElement("video")
            sourceVideo.crossOrigin = "anonymous"
            sourceVideo.preload = "auto"
            sourceVideo.playsInline = true
            sourceVideo.muted = videoMuted
            sourceVideo.loop = videoLoop
            sourceVideo.playbackRate = clamp(videoPlaybackRate, 0.25, 4)
            sourceVideo.setAttribute("playsinline", "")
            sourceVideo.onloadedmetadata = () => {
                if (!sourceVideo || disposed) return
                imageWidth = sourceVideo.videoWidth || 1
                imageHeight = sourceVideo.videoHeight || 1
            }
            sourceVideo.onloadeddata = () => {
                if (disposed) return
                setWebglFailed(false)
                resize()
                if (!frame) frame = requestAnimationFrame(render)
                if (videoAutoPlay && sourceVideo) {
                    void sourceVideo.play().catch(() => undefined)
                }
            }
            sourceVideo.onerror = () => setWebglFailed(true)
            sourceVideo.src = mediaSrc
            sourceVideo.load()
        } else {
            const sourceImage = new Image()
            sourceImage.crossOrigin = "anonymous"
            sourceImage.onload = () => {
                if (disposed || !texture) return
                imageWidth = sourceImage.naturalWidth || 1
                imageHeight = sourceImage.naturalHeight || 1
                try {
                    gl.bindTexture(gl.TEXTURE_2D, texture)
                    gl.texImage2D(
                        gl.TEXTURE_2D,
                        0,
                        gl.RGBA,
                        gl.RGBA,
                        gl.UNSIGNED_BYTE,
                        sourceImage
                    )
                    setWebglFailed(false)
                    resize()
                    frame = requestAnimationFrame(render)
                } catch (error) {
                    console.warn("FluidMaskReveal: image texture failed", error)
                    setWebglFailed(true)
                }
            }
            sourceImage.onerror = () => setWebglFailed(true)
            sourceImage.src = mediaSrc
        }

        return () => {
            disposed = true
            cancelAnimationFrame(frame)
            resizeObserver.disconnect()
            intersectionObserver.disconnect()
            root.removeEventListener("pointermove", onPointerMove)
            root.removeEventListener("pointerenter", onPointerEnter)
            root.removeEventListener("pointerleave", onPointerLeave)
            root.removeEventListener("pointerdown", onPointerDown)
            if (sourceVideo) {
                sourceVideo.pause()
                sourceVideo.removeAttribute("src")
                sourceVideo.load()
            }
            if (texture) gl.deleteTexture(texture)
            if (buffer) gl.deleteBuffer(buffer)
            if (program) gl.deleteProgram(program)
            if (vertexShader) gl.deleteShader(vertexShader)
            if (fragmentShader) gl.deleteShader(fragmentShader)
            // Release the WebGL context itself. Browsers cap the number of
            // live contexts, and deleting the resources above does not free it.
            gl.getExtension("WEBGL_lose_context")?.loseContext()
        }
    }, [
        chromaticSplit,
        fluidRadius,
        fluidStrength,
        fluidWave,
        imagePositionX,
        imagePositionY,
        imageZoom,
        mediaSrc,
        mediaType,
        pointerSmoothing,
        renderQuality,
        useWebGL,
        velocityDecay,
        videoAutoPlay,
        videoLoop,
        videoMuted,
        videoPlaybackRate,
    ])

    const rootStyle: CSSProperties = {
        ...style,
        position: "relative",
        width: "100%",
        height: "100%",
        minWidth: 1,
        minHeight: 1,
        overflow: "hidden",
        background,
        borderRadius,
        isolation: "isolate",
    }
    const maskStyle: Record<string, unknown> = maskComplete
        ? {}
        : {
              WebkitMaskImage: maskImage,
              maskImage,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: `${maskPositionX}% ${maskPositionY}%`,
              maskPosition: `${maskPositionX}% ${maskPositionY}%`,
              WebkitMaskSize: maskSize,
              maskSize,
              WebkitMaskMode: "alpha",
              maskMode: "alpha",
          }
    const mediaStyle: CSSProperties = {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
    }

    return (
        <div
            ref={rootRef}
            style={rootStyle}
            role={mediaType === "video" ? "region" : "img"}
            aria-label={mediaAlt}
        >
            <motion.div style={{ ...mediaStyle, ...(maskStyle as object) }}>
                {!useWebGL || webglFailed ? (
                    mediaType === "video" ? (
                        <video
                            src={videoSrc}
                            poster={videoPoster?.src}
                            autoPlay={!isStatic && videoAutoPlay}
                            loop={videoLoop}
                            muted={videoMuted}
                            controls={!isStatic && videoControls}
                            playsInline
                            preload="auto"
                            onLoadedMetadata={(event) => {
                                event.currentTarget.playbackRate = clamp(
                                    videoPlaybackRate,
                                    0.25,
                                    4
                                )
                            }}
                            style={{
                                ...mediaStyle,
                                objectFit: "cover",
                                objectPosition: `${imagePositionX}% ${imagePositionY}%`,
                                transform: `scale(${Math.max(1, imageZoom / 100)})`,
                                transformOrigin: `${imagePositionX}% ${imagePositionY}%`,
                            }}
                        />
                    ) : (
                        <img
                            src={imageSrc}
                            srcSet={image?.srcSet}
                            alt=""
                            draggable={false}
                            style={{
                                ...mediaStyle,
                                objectFit: "cover",
                                objectPosition: `${imagePositionX}% ${imagePositionY}%`,
                                transform: `scale(${Math.max(1, imageZoom / 100)})`,
                                transformOrigin: `${imagePositionX}% ${imagePositionY}%`,
                                userSelect: "none",
                            }}
                        />
                    )
                ) : (
                    <canvas
                        ref={canvasRef}
                        aria-hidden="true"
                        style={mediaStyle}
                    />
                )}
            </motion.div>
        </div>
    )
}

addPropertyControls(FluidMaskReveal, {
    mediaType: {
        type: ControlType.Enum,
        title: "Media Type",
        defaultValue: "image",
        options: ["image", "video"],
        optionTitles: ["Image", "Video"],
        displaySegmentedControl: true,
    },
    image: {
        type: ControlType.ResponsiveImage,
        title: "Image",
        hidden: (props) => props.mediaType === "video",
    },
    videoFile: {
        type: ControlType.File,
        title: "Video",
        allowedFileTypes: ["mp4", "webm", "mov", "video/*"],
        hidden: (props) => props.mediaType !== "video",
    },
    videoPoster: {
        type: ControlType.ResponsiveImage,
        title: "Poster",
        hidden: (props) => props.mediaType !== "video",
    },
    videoAutoPlay: {
        type: ControlType.Boolean,
        title: "Autoplay",
        defaultValue: true,
        hidden: (props) => props.mediaType !== "video",
    },
    videoLoop: {
        type: ControlType.Boolean,
        title: "Loop",
        defaultValue: true,
        hidden: (props) => props.mediaType !== "video",
    },
    videoMuted: {
        type: ControlType.Boolean,
        title: "Muted",
        defaultValue: true,
        hidden: (props) => props.mediaType !== "video",
        description: "Muted video can autoplay in modern browsers.",
    },
    videoControls: {
        type: ControlType.Boolean,
        title: "Controls",
        defaultValue: false,
        hidden: (props) => props.mediaType !== "video",
        description:
            "Native controls use the regular video renderer and disable Fluid Hover.",
    },
    videoPlaybackRate: {
        type: ControlType.Number,
        title: "Playback Rate",
        defaultValue: 1,
        min: 0.25,
        max: 4,
        step: 0.25,
        hidden: (props) => props.mediaType !== "video",
    },
    altText: {
        type: ControlType.String,
        title: "Alt Text",
        defaultValue: "",
        placeholder: "Describe the image…",
    },
    background: {
        type: ControlType.Color,
        title: "Background",
        defaultValue: "#FFFFFF",
    },
    borderRadius: {
        type: ControlType.Number,
        title: "Radius",
        defaultValue: 0,
        min: 0,
        max: 200,
        step: 1,
        unit: "px",
    },
    imagePositionX: {
        type: ControlType.Number,
        title: "Image X",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
    },
    imagePositionY: {
        type: ControlType.Number,
        title: "Image Y",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
    },
    imageZoom: {
        type: ControlType.Number,
        title: "Image Zoom",
        defaultValue: 100,
        min: 100,
        max: 300,
        step: 5,
        unit: "%",
        description:
            "Proportional cover scaling. The image always fills the container; higher values crop more at the edges.",
    },
    maskType: {
        type: ControlType.Enum,
        title: "Mask Type",
        defaultValue: "svg",
        options: ["text", "svg"],
        optionTitles: ["Text", "SVG"],
        displaySegmentedControl: true,
    },
    maskText: {
        type: ControlType.String,
        title: "Word",
        defaultValue: "Creative",
        placeholder: "Type a word…",
        hidden: (props) => props.maskType !== "text",
    },
    maskFont: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        displayTextAlignment: false,
        defaultValue: {
            fontSize: "180px",
            variant: "Extra Bold",
            letterSpacing: "-0.04em",
            lineHeight: "1em",
        },
        hidden: (props) => props.maskType !== "text",
    },
    textAutoFit: {
        type: ControlType.Boolean,
        title: "Auto Fit",
        defaultValue: true,
        hidden: (props) => props.maskType !== "text",
        description: "Fit the word proportionally inside the component.",
    },
    textPadding: {
        type: ControlType.Number,
        title: "Text Padding",
        defaultValue: 8,
        min: 0,
        max: 45,
        step: 1,
        unit: "%",
        hidden: (props) =>
            props.maskType !== "text" || props.textAutoFit === false,
    },
    textPositionX: {
        type: ControlType.Number,
        title: "Text X",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
        hidden: (props) => props.maskType !== "text",
    },
    textPositionY: {
        type: ControlType.Number,
        title: "Text Y",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
        hidden: (props) => props.maskType !== "text",
    },
    maskFile: {
        type: ControlType.File,
        title: "Custom SVG",
        allowedFileTypes: ["svg", "image/svg+xml"],
        description: "Leave empty to use the original Creative SVG mask.",
        hidden: (props) => props.maskType === "text",
    },
    maskStartScale: {
        type: ControlType.Number,
        title: "Mask Start",
        defaultValue: 90,
        min: 5,
        max: 500,
        step: 5,
        unit: "%",
    },
    maskEndScale: {
        type: ControlType.Number,
        title: "Mask End",
        defaultValue: 5000,
        min: 500,
        max: 10000,
        step: 100,
        unit: "%",
        description:
            "The mask is removed at the end for a guaranteed full reveal.",
    },
    maskPositionX: {
        type: ControlType.Number,
        title: "Mask X",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
    },
    maskPositionY: {
        type: ControlType.Number,
        title: "Mask Y",
        defaultValue: 50,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
    },
    scrollDistance: {
        type: ControlType.Number,
        title: "Scroll Length",
        defaultValue: 150,
        min: 25,
        max: 600,
        step: 5,
        unit: "vh",
        description: "Scroll distance from the start to the completed reveal.",
    },
    scrollStartOffset: {
        type: ControlType.Number,
        title: "Start Offset",
        defaultValue: 0,
        min: -100,
        max: 100,
        step: 5,
        unit: "vh",
        description:
            "Positive values start before the component reaches the viewport top.",
    },
    revealStart: {
        type: ControlType.Number,
        title: "Reveal Start",
        defaultValue: 0,
        min: 0,
        max: 0.9,
        step: 0.05,
    },
    revealEnd: {
        type: ControlType.Number,
        title: "Reveal End",
        defaultValue: 1,
        min: 0.1,
        max: 1,
        step: 0.05,
    },
    easing: {
        type: ControlType.Enum,
        title: "Easing",
        defaultValue: "smooth",
        options: ["linear", "smooth", "soft", "dramatic"],
        optionTitles: ["Linear", "Smooth", "Soft Out", "Dramatic"],
    },
    previewProgress: {
        type: ControlType.Number,
        title: "Canvas Preview",
        defaultValue: 0,
        min: 0,
        max: 100,
        step: 1,
        unit: "%",
        description: "Preview the scroll state while editing on the Canvas.",
    },
    reducedMotionRevealed: {
        type: ControlType.Boolean,
        title: "Reduced Motion",
        defaultValue: true,
        description:
            "Show the final revealed image when reduced motion is enabled.",
    },
    enableFluid: {
        type: ControlType.Boolean,
        title: "Fluid Hover",
        defaultValue: true,
    },
    fluidStrength: {
        type: ControlType.Number,
        title: "Strength",
        defaultValue: 0.12,
        min: 0,
        max: 0.5,
        step: 0.01,
        hidden: (props) => !props.enableFluid,
    },
    fluidRadius: {
        type: ControlType.Number,
        title: "Falloff",
        defaultValue: 0.28,
        min: 0.05,
        max: 0.8,
        step: 0.01,
        hidden: (props) => !props.enableFluid,
    },
    fluidWave: {
        type: ControlType.Number,
        title: "Ripple",
        defaultValue: 0.65,
        min: 0,
        max: 1,
        step: 0.05,
        hidden: (props) => !props.enableFluid,
    },
    chromaticSplit: {
        type: ControlType.Number,
        title: "RGB Split",
        defaultValue: 0.8,
        min: 0,
        max: 2,
        step: 0.05,
        hidden: (props) => !props.enableFluid,
    },
    pointerSmoothing: {
        type: ControlType.Number,
        title: "Smoothing",
        defaultValue: 0.78,
        min: 0,
        max: 0.98,
        step: 0.01,
        hidden: (props) => !props.enableFluid,
    },
    velocityDecay: {
        type: ControlType.Number,
        title: "Dissipation",
        defaultValue: 0.92,
        min: 0.5,
        max: 0.99,
        step: 0.01,
        hidden: (props) => !props.enableFluid,
    },
    renderQuality: {
        type: ControlType.Number,
        title: "Quality",
        defaultValue: 1.5,
        min: 0.5,
        max: 2.5,
        step: 0.25,
        hidden: (props) => !props.enableFluid,
    },
})

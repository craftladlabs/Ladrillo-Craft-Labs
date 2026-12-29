import { forwardRef, useEffect, useRef, type ComponentType, type ForwardedRef } from "react"
import { useIsStaticRenderer } from "framer"

const WORK_SCROLL_MIN_WIDTH = 810
const PIN_TOP = 84

// This override is attached to "Work Cards Clip" on every breakpoint.
// It maps vertical page progress to the clip's native horizontal scroll.
// CMS cards remain ordinary, untransformed links.
export function withSwissMotion(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef(function SwissMotion(
        props: any,
        forwardedRef: ForwardedRef<HTMLElement>
    ) {
        const rootRef = useRef<HTMLElement | null>(null)
        const isStatic = useIsStaticRenderer()

        useEffect(() => {
            const clip = rootRef.current
            if (!clip || isStatic || typeof window === "undefined") return

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            )
            let dispose = () => {}

            const start = () => {
                dispose()
                dispose = () => {}
                clip.scrollLeft = 0
                if (reducedMotion.matches) return

                const originalStyles = new Map<
                    HTMLElement,
                    Map<string, [string, string]>
                >()

                const setStyle = (
                    element: HTMLElement,
                    property: string,
                    value: string
                ) => {
                    if (!originalStyles.has(element)) {
                        originalStyles.set(element, new Map())
                    }
                    const saved = originalStyles.get(element)!
                    if (!saved.has(property)) {
                        saved.set(property, [
                            element.style.getPropertyValue(property),
                            element.style.getPropertyPriority(property),
                        ])
                    }
                    if (element.style.getPropertyValue(property) !== value) {
                        element.style.setProperty(property, value)
                    }
                }

                const restoreStyles = () => {
                    originalStyles.forEach((styles, element) => {
                        styles.forEach(([value, priority], property) => {
                            if (value) {
                                element.style.setProperty(property, value, priority)
                            } else {
                                element.style.removeProperty(property)
                            }
                        })
                    })
                    originalStyles.clear()
                }

                const ancestor = (name: string) =>
                    clip.closest<HTMLElement>(
                        '[data-framer-name="' + name + '"]'
                    )
                const descendant = (name: string) =>
                    clip.querySelector<HTMLElement>(
                        '[data-framer-name="' + name + '"]'
                    )

                let frame = 0
                let resizeFrame = 0
                let stopped = false
                let active = false
                let travel = 0
                let runway: HTMLElement | null = null
                let viewport: HTMLElement | null = null
                let track: HTMLElement | null = null
                let progress: HTMLElement | null = null

                const update = () => {
                    frame = 0
                    if (
                        stopped ||
                        !active ||
                        !runway ||
                        !viewport ||
                        !track ||
                        travel <= 0
                    ) {
                        return
                    }

                    const distance = Math.max(
                        0,
                        Math.min(
                            travel,
                            PIN_TOP - runway.getBoundingClientRect().top
                        )
                    )

                    if (Math.abs(clip.scrollLeft - distance) > 0.5) {
                        clip.scrollLeft = distance
                    }

                    if (progress) {
                        setStyle(
                            progress,
                            "transform",
                            "scaleX(" + Math.max(0.025, distance / travel) + ")"
                        )
                    }
                }

                const schedule = () => {
                    if (!frame && !stopped) {
                        frame = window.requestAnimationFrame(update)
                    }
                }

                const configure = () => {
                    resizeFrame = 0
                    if (stopped) return

                    clip.scrollLeft = 0
                    restoreStyles()
                    active = false
                    travel = 0

                    if (window.innerWidth < WORK_SCROLL_MIN_WIDTH) return

                    runway = ancestor("Work Scroll Runway")
                    viewport = ancestor("Work Scroll Viewport")
                    track = descendant("Projects Collection")

                    if (!runway || !viewport || !track) return

                    const section =
                        runway.closest<HTMLElement>(
                            '[data-framer-name="Work — horizontal exhibition"]'
                        ) || runway
                    progress = section.querySelector<HTMLElement>(
                        '[data-framer-name="Work Progress Fill"]'
                    )

                    const items = Array.from(track.children).filter(
                        (element): element is HTMLElement =>
                            element instanceof HTMLElement &&
                            element.dataset.framerName === "Project Item" &&
                            element.getBoundingClientRect().width > 0
                    )

                    const width = clip.clientWidth || runway.clientWidth
                    if (!width || items.length < 2) return

                    const tablet = window.innerWidth < 1200
                    const cardWidth = Math.round(
                        Math.min(
                            760,
                            Math.max(440, width * (tablet ? 0.82 : 0.66))
                        )
                    )

                    setStyle(clip, "overflow-x", "hidden")
                    setStyle(clip, "overflow-y", "clip")
                    setStyle(clip, "scroll-behavior", "auto")
                    setStyle(clip, "overscroll-behavior-x", "contain")

                    setStyle(track, "display", "flex")
                    setStyle(track, "flex-direction", "row")
                    setStyle(track, "flex-wrap", "nowrap")
                    setStyle(track, "align-items", "flex-start")
                    setStyle(track, "width", "max-content")
                    setStyle(track, "gap", "32px")

                    for (const item of items) {
                        setStyle(item, "flex", "0 0 " + cardWidth + "px")
                        setStyle(item, "width", cardWidth + "px")
                        setStyle(item, "height", "auto")
                    }

                    travel = Math.max(0, track.scrollWidth - clip.clientWidth)

                    const available = window.innerHeight - PIN_TOP - 20
                    let contentHeight = viewport.getBoundingClientRect().height

                    if (contentHeight > available) {
                        const heading = section.querySelector<HTMLElement>(
                            '[data-framer-name="Motion Work Title"]'
                        )
                        const title = heading?.querySelector<HTMLElement>("h2")
                        if (heading && title) {
                            setStyle(heading, "gap", "12px")
                            setStyle(title, "font-size", tablet ? "36px" : "48px")
                            contentHeight = viewport.getBoundingClientRect().height
                        }

                        const shrink = Math.max(0, contentHeight - available)
                        for (const item of items) {
                            const visual = item.querySelector<HTMLElement>(
                                '[data-framer-name="Project Visual"]'
                            )
                            if (!visual) continue
                            const visualHeight = Math.max(
                                100,
                                visual.getBoundingClientRect().height - shrink
                            )
                            setStyle(visual, "height", visualHeight + "px")
                            const mark = visual.querySelector<HTMLElement>(
                                '[data-framer-name="Project Cover Title"] p'
                            )
                            if (mark) {
                                setStyle(
                                    mark,
                                    "font-size",
                                    Math.min(160, visualHeight - 40) + "px"
                                )
                            }
                        }
                        contentHeight = viewport.getBoundingClientRect().height
                    }

                    if (contentHeight > available + 1 || travel <= 0) {
                        clip.scrollLeft = 0
                        restoreStyles()
                        travel = 0
                        return
                    }

                    setStyle(runway, "height", contentHeight + travel + "px")
                    setStyle(runway, "overflow", "visible")
                    setStyle(viewport, "position", "sticky")
                    setStyle(viewport, "top", PIN_TOP + "px")
                    setStyle(viewport, "overflow", "visible")
                    setStyle(viewport, "flex-shrink", "0")

                    active = true
                    schedule()
                }

                const reconfigure = () => {
                    if (!resizeFrame && !stopped) {
                        resizeFrame = window.requestAnimationFrame(configure)
                    }
                }

                window.addEventListener("scroll", schedule, { passive: true })
                window.addEventListener("resize", reconfigure, { passive: true })

                const observer = new MutationObserver(reconfigure)
                observer.observe(clip, { childList: true, subtree: true })

                document.fonts?.ready.then(() => {
                    if (!stopped) reconfigure()
                })

                configure()

                dispose = () => {
                    stopped = true
                    window.cancelAnimationFrame(frame)
                    window.cancelAnimationFrame(resizeFrame)
                    window.removeEventListener("scroll", schedule)
                    window.removeEventListener("resize", reconfigure)
                    observer.disconnect()
                    clip.scrollLeft = 0
                    restoreStyles()
                }
            }

            start()
            reducedMotion.addEventListener("change", start)

            return () => {
                dispose()
                reducedMotion.removeEventListener("change", start)
            }
        }, [isStatic])

        return (
            <Component
                {...props}
                ref={(node: HTMLElement | null) => {
                    rootRef.current = node
                    if (typeof forwardedRef === "function") {
                        forwardedRef(node)
                    } else if (forwardedRef) {
                        forwardedRef.current = node
                    }
                }}
            />
        )
    })
}

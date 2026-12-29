import React, { useEffect, useRef } from "react"

import { addPropertyControls, ControlType, RenderTarget } from "framer"

import Lenis from "https://esm.sh/lenis@1.1.18"

export default function SmoothScroll({ intensity = 10 }) {
    const lenisRef = useRef(null)

    useEffect(() => {
        if (RenderTarget.current() === RenderTarget.thumbnail) return

        // Prevent browser scroll restoration on SPA navigation
        const prevScrollRestoration = history.scrollRestoration
        history.scrollRestoration = "manual"

        // Force scroll to top on page load before Lenis takes over
        window.scrollTo(0, 0)
        document.documentElement.scrollTop = 0
        document.body.scrollTop = 0

        const isScrollable = (element) => {
            const style = window.getComputedStyle(element)

            return (
                ["auto", "scroll"].includes(style.overflowY) &&
                element.scrollHeight > element.clientHeight
            )
        }

        const addPreventAttribute = () => {
            document.querySelectorAll("*").forEach((el) => {
                if (isScrollable(el)) {
                    el.setAttribute("data-lenis-prevent", "")
                }
            })
        }

        addPreventAttribute()

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === "childList") {
                    mutation.addedNodes.forEach((node) => {
                        if (node.nodeType === 1) {
                            if (isScrollable(node)) {
                                node.setAttribute("data-lenis-prevent", "")
                            }

                            node.querySelectorAll("*").forEach((el) => {
                                if (isScrollable(el)) {
                                    el.setAttribute("data-lenis-prevent", "")
                                }
                            })
                        }
                    })
                }
            })
        })

        observer.observe(document.body, { childList: true, subtree: true })

        // Reset scroll once more right before Lenis init
        window.scrollTo(0, 0)

        lenisRef.current = new Lenis({
            duration: 1.2,

            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),

            direction: "vertical",

            gestureDirection: "vertical",

            smooth: true,

            smoothTouch: false,

            touchMultiplier: 2,
        })

        // Force Lenis to start from top position
        lenisRef.current.scrollTo(0, { immediate: true })

        // --- Intercept History API to catch Framer SPA navigation ---
        const resetScroll = () => {
            lenisRef.current?.stop()
            window.scrollTo(0, 0)
            document.documentElement.scrollTop = 0
            document.body.scrollTop = 0
            requestAnimationFrame(() => {
                lenisRef.current?.scrollTo(0, { immediate: true })
                lenisRef.current?.start()
            })
        }

        const originalPushState = history.pushState
        const originalReplaceState = history.replaceState

        history.pushState = function (...args) {
            originalPushState.apply(this, args)
            resetScroll()
        }

        history.replaceState = function (...args) {
            originalReplaceState.apply(this, args)
            resetScroll()
        }

        const handlePopState = () => resetScroll()
        window.addEventListener("popstate", handlePopState)

        // --- Properly managed RAF loop with cancellation ---
        let isActive = true
        let rafId = null

        function raf(time) {
            if (!isActive) return
            lenisRef.current?.raf(time)
            rafId = requestAnimationFrame(raf)
        }

        rafId = requestAnimationFrame(raf)

        return () => {
            // Stop RAF loop immediately to prevent scroll interference
            isActive = false
            if (rafId !== null) cancelAnimationFrame(rafId)

            // Restore History API
            history.pushState = originalPushState
            history.replaceState = originalReplaceState
            window.removeEventListener("popstate", handlePopState)

            // Force scroll to top before destroying (prepares for next page)
            window.scrollTo(0, 0)
            document.documentElement.scrollTop = 0
            document.body.scrollTop = 0

            // Destroy Lenis and clean up
            lenisRef.current?.destroy()
            lenisRef.current = null

            observer.disconnect()

            // Restore scroll restoration setting
            history.scrollRestoration = prevScrollRestoration
        }
    }, [])

    useEffect(() => {
        if (lenisRef.current) {
            // New conversion function for improved smoothness

            const convertIntensityToLenisSmooth = (intensity) => {
                // Map 1-100 to a smoothness range of 0.95 (almost no smoothing) to 0.05 (very smooth)

                return 0.95 - (intensity - 1) * (0.9 / 99)
            }

            const lenisSmooth = convertIntensityToLenisSmooth(intensity)

            lenisRef.current.options.lerp = lenisSmooth
        }
    }, [intensity])

    if (RenderTarget.current() === RenderTarget.thumbnail) {
        return null
    }

    return <slot />
}

addPropertyControls(SmoothScroll, {
    intensity: {
        type: ControlType.Number,

        title: "Intensity",

        defaultValue: 10,

        min: 1,

        max: 100,

        step: 1,
    },
})

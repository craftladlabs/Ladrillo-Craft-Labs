import {
    addPropertyControls,
    ControlType,
    useScroll,
    useMotionValueEvent,
} from "framer"
import { useState, useRef, useEffect } from "react"

interface Props {
    targetName: string
    headerHeight: number
    threshold: number
    minScrollY: number
    debug: boolean
}

/**
 * QuickReturnController
 * Finds a Framer layer by its name (data-framer-name attribute)
 * and animates it to hide on scroll down / show on scroll up.
 * Place this component anywhere on the page — it doesn't need to be
 * inside the header.
 */
export default function QuickReturnController({
    targetName = "Header",
    headerHeight = 190,
    threshold = 40,
    minScrollY = 100,
    debug = false,
}: Props) {
    const { scrollY } = useScroll()
    const [isVisible, setIsVisible] = useState(true)
    const lastScrollY = useRef(0)
    const scrollDistance = useRef(0)
    const targetRef = useRef<HTMLElement | null>(null)

    const [debugInfo, setDebugInfo] = useState({
        targetFound: false,
        scrollY: 0,
        visible: true,
    })

    // Find target element by Framer layer name
    useEffect(() => {
        if (!targetName) return

        // Framer assigns data-framer-name to layers
        const el = document.querySelector(
            `[data-framer-name="${targetName}"]`
        ) as HTMLElement | null

        if (el) {
            targetRef.current = el
            el.style.transition =
                "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)"
            el.style.willChange = "transform"
            console.log(`[QuickReturn] Found target: "${targetName}"`)
        } else {
            console.warn(`[QuickReturn] Layer "${targetName}" not found`)
        }

        setDebugInfo((prev) => ({ ...prev, targetFound: !!el }))
    }, [targetName])

    // Apply transform to the target
    useEffect(() => {
        if (!targetRef.current) return
        targetRef.current.style.transform = isVisible
            ? "translateY(0px)"
            : `translateY(-${headerHeight}px)`
    }, [isVisible, headerHeight])

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (!targetRef.current) return

        const diff = latest - lastScrollY.current
        scrollDistance.current += diff

        // Hide when scrolled down past threshold
        if (scrollDistance.current > threshold && latest > minScrollY) {
            setIsVisible(false)
            scrollDistance.current = 0
        }

        // Show when scrolled up past threshold
        if (scrollDistance.current < -threshold) {
            setIsVisible(true)
            scrollDistance.current = 0
        }

        lastScrollY.current = latest

        if (debug) {
            setDebugInfo((prev) => ({
                ...prev,
                scrollY: Math.round(latest),
                visible: isVisible,
            }))
        }
    })

    if (!debug) return null

    return (
        <div
            style={{
                position: "fixed",
                bottom: 16,
                right: 16,
                background: "rgba(0,0,0,0.9)",
                color: "#0f0",
                fontFamily: "monospace",
                fontSize: 11,
                padding: "10px 14px",
                borderRadius: 6,
                zIndex: 99999,
                whiteSpace: "pre",
                lineHeight: 1.5,
                minWidth: 200,
                pointerEvents: "none",
            }}
        >
            {`LAYER: "${targetName}"
TARGET: ${debugInfo.targetFound ? "FOUND" : "NOT FOUND"}
SCROLL_Y: ${debugInfo.scrollY}
VISIBLE: ${debugInfo.visible}`}
        </div>
    )
}

addPropertyControls(QuickReturnController, {
    targetName: {
        type: ControlType.String,
        title: "Layer Name",
        defaultValue: "Header",
        description: "Exact name of the header layer in Framer's layer tree",
    },
    headerHeight: {
        type: ControlType.Number,
        title: "Header Height",
        defaultValue: 190,
        min: 50,
        max: 500,
        step: 10,
    },
    threshold: {
        type: ControlType.Number,
        title: "Scroll Threshold",
        defaultValue: 40,
        min: 5,
        max: 200,
        step: 5,
    },
    minScrollY: {
        type: ControlType.Number,
        title: "Min Scroll Y",
        defaultValue: 100,
        min: 0,
        max: 500,
        step: 10,
    },
    debug: {
        type: ControlType.Boolean,
        title: "Debug Mode",
        defaultValue: false,
        enabledTitle: "On",
        disabledTitle: "Off",
    },
})

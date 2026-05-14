"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"

export default function RotatingEarth({ width = 800, height = 600, className = "", markers = [] }) {
  const canvasRef = useRef(null)
  const markerEls = useRef({})
  const autoRotateRef = useRef(true)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeMarker, setActiveMarker] = useState(null)
  const [activeMarkerPos, setActiveMarkerPos] = useState({ x: 0, y: 0 })
  const frontMarkerRef = useRef(null)
  const [frontMarkerId, setFrontMarkerId] = useState(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    const containerWidth = Math.min(width, window.innerWidth - 40)
    const containerHeight = Math.min(height, window.innerHeight - 100)
    const radius = Math.min(containerWidth, containerHeight) / 2.5

    const dpr = window.devicePixelRatio || 1
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    context.scale(dpr, dpr)

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([containerWidth / 2, containerHeight / 2])
      .clipAngle(90)

    const path = d3.geoPath().projection(projection).context(context)

    const pointInPolygon = (point, polygon) => {
      const [x, y] = point
      let inside = false
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i]
        const [xj, yj] = polygon[j]
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside
        }
      }
      return inside
    }

    const pointInFeature = (point, feature) => {
      const geometry = feature.geometry
      if (geometry.type === "Polygon") {
        const coordinates = geometry.coordinates
        if (!pointInPolygon(point, coordinates[0])) return false
        for (let i = 1; i < coordinates.length; i++) {
          if (pointInPolygon(point, coordinates[i])) return false
        }
        return true
      } else if (geometry.type === "MultiPolygon") {
        for (const polygon of geometry.coordinates) {
          if (pointInPolygon(point, polygon[0])) {
            let inHole = false
            for (let i = 1; i < polygon.length; i++) {
              if (pointInPolygon(point, polygon[i])) { inHole = true; break }
            }
            if (!inHole) return true
          }
        }
        return false
      }
      return false
    }

    const generateDotsInPolygon = (feature, dotSpacing = 16) => {
      const dots = []
      const bounds = d3.geoBounds(feature)
      const [[minLng, minLat], [maxLng, maxLat]] = bounds
      const stepSize = dotSpacing * 0.08
      for (let lng = minLng; lng <= maxLng; lng += stepSize) {
        for (let lat = minLat; lat <= maxLat; lat += stepSize) {
          const point = [lng, lat]
          if (pointInFeature(point, feature)) dots.push(point)
        }
      }
      return dots
    }

    const allDots = []
    let landFeatures

    const updateMarkerDom = () => {
      const rot = projection.rotate()
      const center = [-rot[0], -rot[1]]
      let closestId = null
      let closestDist = Infinity

      markers.forEach(marker => {
        const dist = d3.geoDistance([marker.lng, marker.lat], center)
        if (dist < Math.PI / 2 && dist < closestDist) {
          closestDist = dist
          closestId = marker.id
        }
      })

      if (closestId !== frontMarkerRef.current) {
        frontMarkerRef.current = closestId
        setFrontMarkerId(closestId)
      }

      markers.forEach(marker => {
        const el = markerEls.current[marker.id]
        if (!el) return
        const projected = projection([marker.lng, marker.lat])
        const dist = d3.geoDistance([marker.lng, marker.lat], center)
        const visible = dist < Math.PI / 2
        if (visible && projected) {
          el.style.visibility = "visible"
          el.style.left = `${projected[0]}px`
          el.style.top = `${projected[1]}px`
        } else {
          el.style.visibility = "hidden"
        }
      })
    }

    const render = () => {
      context.clearRect(0, 0, containerWidth, containerHeight)
      const currentScale = projection.scale()
      const scaleFactor = currentScale / radius

      context.beginPath()
      context.arc(containerWidth / 2, containerHeight / 2, currentScale, 0, 2 * Math.PI)
      context.fillStyle = "#0a0a0b"
      context.fill()

      if (landFeatures) {
        const graticule = d3.geoGraticule()
        context.beginPath()
        path(graticule())
        context.strokeStyle = "#ffffff"
        context.lineWidth = 1 * scaleFactor
        context.globalAlpha = 0.25
        context.stroke()
        context.globalAlpha = 1

        context.beginPath()
        landFeatures.features.forEach((feature) => { path(feature) })
        context.strokeStyle = "#ffffff"
        context.lineWidth = 1 * scaleFactor
        context.stroke()

        allDots.forEach((dot) => {
          const projected = projection([dot.lng, dot.lat])
          if (
            projected &&
            projected[0] >= 0 && projected[0] <= containerWidth &&
            projected[1] >= 0 && projected[1] <= containerHeight
          ) {
            context.beginPath()
            context.arc(projected[0], projected[1], 1.2 * scaleFactor, 0, 2 * Math.PI)
            context.fillStyle = "#999999"
            context.fill()
          }
        })
      }

      updateMarkerDom()
    }

    const loadWorldData = async () => {
      try {
        setIsLoading(true)
        const response = await fetch(
          "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json"
        )
        if (!response.ok) throw new Error("Failed to load land data")
        landFeatures = await response.json()
        landFeatures.features.forEach((feature) => {
          const dots = generateDotsInPolygon(feature, 16)
          dots.forEach(([lng, lat]) => allDots.push({ lng, lat, visible: true }))
        })
        render()
        setIsLoading(false)
      } catch (err) {
        setError("Failed to load land map data")
        setIsLoading(false)
      }
    }

    const rotation = [0, 0]

    const rotate = () => {
      if (autoRotateRef.current) {
        rotation[0] += 0.15
        projection.rotate(rotation)
        render()
      } else {
        updateMarkerDom()
      }
    }

    const rotationTimer = d3.timer(rotate)

    const handleMouseDown = (event) => {
      autoRotateRef.current = false
      const startX = event.clientX
      const startY = event.clientY
      const startRotation = [...rotation]

      const handleMouseMove = (moveEvent) => {
        const sensitivity = 0.5
        const dx = moveEvent.clientX - startX
        const dy = moveEvent.clientY - startY
        rotation[0] = startRotation[0] + dx * sensitivity
        rotation[1] = Math.max(-90, Math.min(90, startRotation[1] - dy * sensitivity))
        projection.rotate(rotation)
        render()
      }

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)
        setTimeout(() => { autoRotateRef.current = true }, 10)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    const handleWheel = (event) => {
      event.preventDefault()
      const scaleFactor = event.deltaY > 0 ? 0.97 : 1.03
      const newRadius = Math.max(radius * 0.5, Math.min(radius * 3, projection.scale() * scaleFactor))
      projection.scale(newRadius)
      render()
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    canvas.addEventListener("wheel", handleWheel)

    loadWorldData()

    return () => {
      rotationTimer.stop()
      canvas.removeEventListener("mousedown", handleMouseDown)
      canvas.removeEventListener("wheel", handleWheel)
    }
  }, [width, height])

  const handleMarkerClick = (e, marker) => {
    e.stopPropagation()
    const el = markerEls.current[marker.id]
    if (el) {
      setActiveMarkerPos({
        x: parseFloat(el.style.left) || 0,
        y: parseFloat(el.style.top) || 0,
      })
    }
    autoRotateRef.current = false
    setActiveMarker(prev => prev?.id === marker.id ? null : marker)
  }

  const handleClosePopup = () => {
    setActiveMarker(null)
    autoRotateRef.current = true
  }

  if (error) {
    return (
      <div className={`flex items-center justify-center bg-black rounded-2xl p-8 ${className}`}>
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-auto"
        style={{ background: "transparent", maxWidth: "100%", height: "auto" }}

        onClick={() => { if (activeMarker) { setActiveMarker(null); autoRotateRef.current = true; } }}
      />

      {/* Marker pins */}
      {markers.map(marker => {
        const isFront = frontMarkerId === marker.id && activeMarker?.id !== marker.id
        return (
          <div
            key={marker.id}
            ref={el => { if (el) markerEls.current[marker.id] = el }}
            style={{
              position: "absolute",
              transform: "translate(-50%, -50%)",
              cursor: "pointer",
              zIndex: 10,
              visibility: "hidden",
            }}
            onClick={(e) => handleMarkerClick(e, marker)}
          >
            <div className="relative flex items-center justify-center w-5 h-5">
              <div
                className="absolute w-5 h-5 rounded-full animate-ping opacity-50"
                style={{ backgroundColor: marker.color }}
              />
              <div
                className="w-3 h-3 rounded-full border border-white/80 shadow-lg"
                style={{ backgroundColor: marker.color }}
              />
            </div>
            {/* Stage 1: small label when this is the frontmost marker */}
            {isFront && (
              <div style={{ position: "absolute", bottom: "calc(100% + 6px)", left: "50%", transform: "translateX(-50%)", whiteSpace: "nowrap", pointerEvents: "none" }}>
                <span
                  className="px-2 py-0.5 rounded-md text-[10px] font-semibold tracking-widest uppercase"
                  style={{ backgroundColor: "rgba(10,10,11,0.85)", color: marker.color, border: `1px solid ${marker.color}55` }}
                >
                  {marker.tag}
                </span>
              </div>
            )}
          </div>
        )
      })}

      {/* Expanded popup */}
      {activeMarker && (
        <div
          style={{
            position: "absolute",
            left: activeMarkerPos.x,
            top: activeMarkerPos.y - 18,
            transform: "translate(-50%, -100%)",
            zIndex: 20,
            width: 230,
            backgroundImage: activeMarker.image ? `url(${activeMarker.image})` : undefined,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="overflow-hidden rounded-xl border border-[#f0ece6]/10 shadow-2xl"
        >
          {/* Dark overlay so text stays readable */}
          <div style={{ position: "absolute", inset: 0, background: "rgba(10,10,11,0.6)" }} />
          <div style={{ position: "relative" }} className="p-4">
            <button
              onClick={handleClosePopup}
              className="absolute top-2 right-3 text-[#f0ece6]/40 hover:text-[#f0ece6] text-base leading-none"
            >
              ×
            </button>
            <span
              className="text-[9px] tracking-[0.25em] uppercase font-bold mb-2 block"
              style={{ color: activeMarker.color }}
            >
              {activeMarker.tag}
            </span>
            <h3 className="text-sm font-semibold text-[#f0ece6] mb-2 pr-4">{activeMarker.title}</h3>
            <p className="text-[#f0ece6]/50 text-xs leading-relaxed">{activeMarker.description}</p>
          </div>
        </div>
      )}
    </div>
  )
}
"use client"

import { useMemo, useRef, useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Play, CheckCircle, Clock, Mail, DollarSign } from "lucide-react"

export default function WorkflowBuilder() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })

  // Measure container size dynamically
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      setContainerSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      })
    })
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const nodes = useMemo(() => [
    { id: 1, title: "New Client", icon: <Play className="w-5 h-5" />, x: 50, y: 100, color: "bg-blue-500" },
    { id: 2, title: "Send Welcome", icon: <Mail className="w-5 h-5" />, x: 250, y: 50, color: "bg-green-500" },
    { id: 3, title: "Create Project", icon: <CheckCircle className="w-5 h-5" />, x: 250, y: 150, color: "bg-purple-500" },
    { id: 4, title: "Set Reminder", icon: <Clock className="w-5 h-5" />, x: 450, y: 100, color: "bg-yellow-500" },
    { id: 5, title: "Send Invoice", icon: <DollarSign className="w-5 h-5" />, x: 650, y: 100, color: "bg-[#f97316]" },
  ], [])

  const connections = useMemo(() => [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
  ], [])

  // Calculate graph bounding box
  const { offsetX, offsetY } = useMemo(() => {
    if (!nodes.length) return { offsetX: 0, offsetY: 0 }
    const minX = Math.min(...nodes.map(n => n.x))
    const maxX = Math.max(...nodes.map(n => n.x + 80)) // node width approx
    const minY = Math.min(...nodes.map(n => n.y))
    const maxY = Math.max(...nodes.map(n => n.y + 40)) // node height approx

    const graphWidth = maxX - minX
    const graphHeight = maxY - minY

    return {
      offsetX: (containerSize.width - graphWidth) / 2 - minX,
      offsetY: (containerSize.height - graphHeight) / 2 - minY,
    }
  }, [nodes, containerSize])

  return (
    <div
      ref={containerRef}
      className="relative w-full h-96 bg-zinc-950 rounded-2xl p-8 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#f97316" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Connection lines */}
      <svg className="absolute inset-0 w-full h-full">
        {connections.map((connection, index) => {
          const fromNode = nodes.find(n => n.id === connection.from)
          const toNode = nodes.find(n => n.id === connection.to)
          if (!fromNode || !toNode) return null

          return (
            <motion.line
              key={index}
              x1={fromNode.x + 40 + offsetX}
              y1={fromNode.y + 20 + offsetY}
              x2={toNode.x + offsetX}
              y2={toNode.y + 20 + offsetY}
              stroke="#f97316"
              strokeWidth="2"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: index * 0.3, duration: 1, ease: "easeInOut" }}
            />
          )
        })}
      </svg>

      {/* Workflow nodes */}
      {nodes.map((node, index) => (
        <motion.div
          key={node.id}
          className={`absolute ${node.color} rounded-xl p-3 text-white shadow-lg border border-gray-700`}
          style={{ left: node.x + offsetX, top: node.y + offsetY }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.2, duration: 0.5, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex items-center gap-2">
            {node.icon}
            <span className="text-sm font-medium whitespace-nowrap">{node.title}</span>
          </div>
        </motion.div>
      ))}

      {/* Animated flow indicators */}
      {connections.map((connection, index) => {
        const fromNode = nodes.find(n => n.id === connection.from)
        const toNode = nodes.find(n => n.id === connection.to)
        if (!fromNode || !toNode) return null

        return (
          <motion.div
            key={`flow-${index}`}
            className="absolute w-2 h-2 bg-[#f97316] rounded-full"
            initial={{
              x: fromNode.x + 40 + offsetX,
              y: fromNode.y + 18 + offsetY,
              opacity: 0,
            }}
            animate={{
              x: toNode.x - 8 + offsetX,
              y: toNode.y + 18 + offsetY,
              opacity: [0, 1, 0],
            }}
            transition={{
              delay: 2 + index * 0.5,
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
          />
        )
      })}
    </div>
  )
}

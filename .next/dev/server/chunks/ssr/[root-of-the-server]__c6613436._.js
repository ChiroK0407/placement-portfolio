module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[externals]/react [external] (react, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react", () => require("react"));

module.exports = mod;
}),
"[project]/components/AnimatedBackground.jsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnimatedBackground
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
'use client';
;
;
function AnimatedBackground() {
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationId;
        const resize = ()=>{
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        const GRID = 40;
        const COLORS = [
            '0, 255, 136',
            '0, 153, 255',
            '180, 0, 255',
            '0, 255, 255'
        ];
        const cols = Math.ceil(canvas.width / GRID) + 1;
        const rows = Math.ceil(canvas.height / GRID) + 1;
        // Build grid nodes
        const nodes = [];
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                nodes.push({
                    x: c * GRID,
                    y: r * GRID
                });
            }
        }
        // Build edges
        const edges = [];
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                const idx = r * cols + c;
                if (c + 1 < cols) edges.push({
                    from: idx,
                    to: idx + 1
                });
                if (r + 1 < rows) edges.push({
                    from: idx,
                    to: idx + cols
                });
            }
        }
        // Streaks — each streak is a chain of edges it will travel
        const MAX_STREAKS = 40;
        const streaks = [];
        const getNeighborEdges = (nodeIdx)=>{
            return edges.filter((e)=>e.from === nodeIdx || e.to === nodeIdx);
        };
        const spawnStreak = ()=>{
            const color = COLORS[Math.floor(Math.random() * COLORS.length)];
            const isHorizontal = Math.random() > 0.5;
            const length = 4 + Math.floor(Math.random() * 8);
            // Pick a random starting node
            const startNodeIdx = Math.floor(Math.random() * nodes.length);
            const startNode = nodes[startNodeIdx];
            // Build a straight path in one direction only
            const path = [];
            let currentNodeIdx = startNodeIdx;
            for(let i = 0; i < length; i++){
                const currentNode = nodes[currentNodeIdx];
                let nextNodeIdx;
                if (isHorizontal) {
                    // Move right along the same row
                    const col = currentNodeIdx % cols;
                    if (col + 1 >= cols) break;
                    nextNodeIdx = currentNodeIdx + 1;
                } else {
                    // Move down along the same column
                    const row = Math.floor(currentNodeIdx / cols);
                    if (row + 1 >= rows) break;
                    nextNodeIdx = currentNodeIdx + cols;
                }
                // Find the matching edge
                const edge = edges.find((e)=>e.from === currentNodeIdx && e.to === nextNodeIdx);
                if (!edge) break;
                path.push(edge);
                currentNodeIdx = nextNodeIdx;
            }
            if (path.length === 0) return;
            streaks.push({
                path,
                progress: 0,
                speed: 0.008 + Math.random() * 0.012,
                color,
                width: 1.5 + Math.random() * 2,
                totalLength: path.length,
                trailLength: 0.4 + Math.random() * 0.3
            });
        };
        for(let i = 0; i < MAX_STREAKS; i++)spawnStreak();
        const draw = ()=>{
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Background
            ctx.fillStyle = '#0a0e27';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            // Dim grid lines
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.05)';
            ctx.lineWidth = 1;
            edges.forEach((edge)=>{
                const a = nodes[edge.from];
                const b = nodes[edge.to];
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            });
            // Dim node dots
            nodes.forEach((node)=>{
                ctx.fillStyle = 'rgba(0, 255, 136, 0.08)';
                ctx.beginPath();
                ctx.arc(node.x, node.y, 1.2, 0, Math.PI * 2);
                ctx.fill();
            });
            // Draw streaks
            streaks.forEach((streak, si)=>{
                streak.progress += streak.speed;
                // Total progress across all edges (0 to totalLength)
                const totalProgress = streak.progress * streak.totalLength;
                const headEdgeIdx = Math.min(Math.floor(totalProgress), streak.path.length - 1);
                const headEdgeProgress = totalProgress - Math.floor(totalProgress);
                // Draw each segment of the streak with fading trail
                for(let i = 0; i <= headEdgeIdx; i++){
                    const edge = streak.path[i];
                    if (!edge) continue;
                    const a = nodes[edge.from];
                    const b = nodes[edge.to];
                    // How far along is the head on this segment
                    const segStart = i === 0 ? 0 : 0;
                    const segEnd = i === headEdgeIdx ? headEdgeProgress : 1;
                    // Fade based on distance from head
                    const distFromHead = headEdgeIdx - i;
                    const fade = Math.max(0, 1 - distFromHead / (streak.trailLength * streak.totalLength + 1));
                    if (fade <= 0) continue;
                    const startX = a.x + (b.x - a.x) * segStart;
                    const startY = a.y + (b.y - a.y) * segStart;
                    const endX = a.x + (b.x - a.x) * segEnd;
                    const endY = a.y + (b.y - a.y) * segEnd;
                    // Glow layer
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = `rgba(${streak.color}, ${fade * 0.3})`;
                    ctx.lineWidth = streak.width + 6;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                    // Core bright line
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = `rgba(${streak.color}, ${fade * 0.95})`;
                    ctx.lineWidth = streak.width;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
                // Bright head dot
                const headEdge = streak.path[headEdgeIdx];
                if (headEdge) {
                    const a = nodes[headEdge.from];
                    const b = nodes[headEdge.to];
                    const hx = a.x + (b.x - a.x) * headEdgeProgress;
                    const hy = a.y + (b.y - a.y) * headEdgeProgress;
                    const glow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 8);
                    glow.addColorStop(0, `rgba(${streak.color}, 1)`);
                    glow.addColorStop(1, `rgba(${streak.color}, 0)`);
                    ctx.fillStyle = glow;
                    ctx.beginPath();
                    ctx.arc(hx, hy, 8, 0, Math.PI * 2);
                    ctx.fill();
                }
                // Respawn when done
                if (streak.progress >= 1) {
                    streaks.splice(si, 1);
                    spawnStreak();
                }
            });
            animationId = requestAnimationFrame(draw);
        };
        animationId = requestAnimationFrame(draw);
        return ()=>{
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', resize);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        style: {
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 0,
            pointerEvents: 'none'
        }
    }, void 0, false, {
        fileName: "[project]/components/AnimatedBackground.jsx",
        lineNumber: 224,
        columnNumber: 5
    }, this);
}
}),
"[project]/pages/_app.jsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedBackground$2e$jsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AnimatedBackground.jsx [ssr] (ecmascript)");
;
;
;
function App({ Component, pageProps }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        style: {
            minHeight: '100vh',
            background: '#0a0e27'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedBackground$2e$jsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/pages/_app.jsx",
                lineNumber: 7,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    position: 'relative',
                    zIndex: 1
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {
                    ...pageProps
                }, void 0, false, {
                    fileName: "[project]/pages/_app.jsx",
                    lineNumber: 9,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/pages/_app.jsx",
                lineNumber: 8,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/pages/_app.jsx",
        lineNumber: 6,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c6613436._.js.map
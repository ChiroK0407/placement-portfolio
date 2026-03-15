module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[externals]/react [external] (react, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react", () => require("react"));

module.exports = mod;
}),
"[project]/components/AnimatedBackground2.jsx [ssr] (ecmascript)", ((__turbopack_context__) => {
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
        const COLORS = {
            cyan: '0, 210, 255',
            green: '0, 255, 136'
        };
        const cols = Math.ceil(canvas.width / GRID) + 2;
        const rows = Math.ceil(canvas.height / GRID) + 2;
        // Grid nodes
        const nodes = [];
        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                nodes.push({
                    x: c * GRID,
                    y: r * GRID
                });
            }
        }
        // Build L-shaped paths (horizontal segment then vertical turn)
        const traces = [];
        const buildTrace = ()=>{
            const colorKey = Math.random() > 0.4 ? 'cyan' : 'green';
            const color = COLORS[colorKey];
            // Random start node
            const startCol = Math.floor(Math.random() * (cols - 4));
            const startRow = Math.floor(Math.random() * (rows - 4));
            // Horizontal length then turn then vertical length
            const hLen = 2 + Math.floor(Math.random() * 6);
            const vLen = 2 + Math.floor(Math.random() * 6);
            const goRight = Math.random() > 0.5;
            const goDown = Math.random() > 0.5;
            const segments = [];
            // Horizontal segment
            for(let i = 0; i < hLen; i++){
                const c = startCol + (goRight ? i : -i);
                const r = startRow;
                if (c < 0 || c >= cols - 1) break;
                const from = r * cols + c;
                const to = r * cols + c + (goRight ? 1 : -1);
                if (to < 0 || to >= nodes.length) break;
                segments.push({
                    from,
                    to
                });
            }
            // Corner turn node
            const cornerCol = startCol + (goRight ? hLen : -hLen);
            const cornerRow = startRow;
            // Vertical segment from corner
            for(let i = 0; i < vLen; i++){
                const c = cornerCol;
                const r = cornerRow + (goDown ? i : -i);
                if (r < 0 || r >= rows - 1 || c < 0 || c >= cols) break;
                const from = r * cols + c;
                const to = (r + (goDown ? 1 : -1)) * cols + c;
                if (to < 0 || to >= nodes.length) break;
                segments.push({
                    from,
                    to
                });
            }
            if (segments.length < 2) return;
            // Collect pad positions (start, corner, end)
            const firstSeg = segments[0];
            const cornerIdx = hLen; // index where turn happens
            const lastSeg = segments[segments.length - 1];
            const pads = [
                nodes[firstSeg.from],
                nodes[segments[Math.min(cornerIdx, segments.length - 1)].from],
                nodes[lastSeg.to]
            ];
            traces.push({
                segments,
                pads,
                color,
                progress: 0,
                speed: 0.003 + Math.random() * 0.005,
                width: 1.5 + Math.random() * 1,
                trailLength: 0.3 + Math.random() * 0.2,
                totalLength: segments.length
            });
        };
        // Spawn initial traces
        for(let i = 0; i < 35; i++)buildTrace();
        // Draw a glowing pad (circle at node)
        const drawPad = (x, y, color, alpha)=>{
            // Outer ring
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(${color}, ${alpha * 0.8})`;
            ctx.lineWidth = 1;
            ctx.stroke();
            // Inner fill
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${color}, ${alpha})`;
            ctx.fill();
            // Glow
            const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
            g.addColorStop(0, `rgba(${color}, ${alpha * 0.5})`);
            g.addColorStop(1, `rgba(${color}, 0)`);
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, Math.PI * 2);
            ctx.fill();
        };
        const draw = ()=>{
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Dark navy background like the reference image
            ctx.fillStyle = '#060d1a';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            // Very subtle grid
            ctx.strokeStyle = 'rgba(0, 180, 255, 0.04)';
            ctx.lineWidth = 0.5;
            for(let r = 0; r < rows; r++){
                for(let c = 0; c < cols; c++){
                    const idx = r * cols + c;
                    if (c + 1 < cols) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[idx].x, nodes[idx].y);
                        ctx.lineTo(nodes[idx + 1].x, nodes[idx + 1].y);
                        ctx.stroke();
                    }
                    if (r + 1 < rows) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[idx].x, nodes[idx].y);
                        ctx.lineTo(nodes[idx + cols].x, nodes[idx + cols].y);
                        ctx.stroke();
                    }
                }
            }
            // Draw each trace
            traces.forEach((trace, ti)=>{
                trace.progress += trace.speed;
                const totalProgress = trace.progress * trace.totalLength;
                const headEdgeIdx = Math.min(Math.floor(totalProgress), trace.segments.length - 1);
                const headEdgeProg = totalProgress - Math.floor(totalProgress);
                // Draw segments with fading trail
                for(let i = 0; i <= headEdgeIdx; i++){
                    const seg = trace.segments[i];
                    if (!seg) continue;
                    const a = nodes[seg.from];
                    const b = nodes[seg.to];
                    if (!a || !b) continue;
                    const segEnd = i === headEdgeIdx ? headEdgeProg : 1;
                    const distFromHead = headEdgeIdx - i;
                    const fade = Math.max(0, 1 - distFromHead / (trace.trailLength * trace.totalLength + 1));
                    if (fade <= 0) continue;
                    const ex = a.x + (b.x - a.x) * segEnd;
                    const ey = a.y + (b.y - a.y) * segEnd;
                    // Wide glow
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(ex, ey);
                    ctx.strokeStyle = `rgba(${trace.color}, ${fade * 0.2})`;
                    ctx.lineWidth = trace.width + 8;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                    // Mid glow
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(ex, ey);
                    ctx.strokeStyle = `rgba(${trace.color}, ${fade * 0.5})`;
                    ctx.lineWidth = trace.width + 3;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                    // Core line
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(ex, ey);
                    ctx.strokeStyle = `rgba(${trace.color}, ${fade * 0.95})`;
                    ctx.lineWidth = trace.width;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
                // Bright head
                const headSeg = trace.segments[headEdgeIdx];
                if (headSeg) {
                    const a = nodes[headSeg.from];
                    const b = nodes[headSeg.to];
                    if (a && b) {
                        const hx = a.x + (b.x - a.x) * headEdgeProg;
                        const hy = a.y + (b.y - a.y) * headEdgeProg;
                        // Outer glow
                        const og = ctx.createRadialGradient(hx, hy, 0, hx, hy, 18);
                        og.addColorStop(0, `rgba(${trace.color}, 0.7)`);
                        og.addColorStop(1, `rgba(${trace.color}, 0)`);
                        ctx.fillStyle = og;
                        ctx.beginPath();
                        ctx.arc(hx, hy, 18, 0, Math.PI * 2);
                        ctx.fill();
                        // White-hot core
                        const ig = ctx.createRadialGradient(hx, hy, 0, hx, hy, 5);
                        ig.addColorStop(0, 'rgba(255, 255, 255, 1)');
                        ig.addColorStop(0.5, `rgba(${trace.color}, 1)`);
                        ig.addColorStop(1, `rgba(${trace.color}, 0)`);
                        ctx.fillStyle = ig;
                        ctx.beginPath();
                        ctx.arc(hx, hy, 5, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }
                // Draw pads at key nodes
                trace.pads.forEach((pad)=>{
                    if (pad) drawPad(pad.x, pad.y, trace.color, 0.4);
                });
                // Respawn
                if (trace.progress >= 1) {
                    traces.splice(ti, 1);
                    buildTrace();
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
        fileName: "[project]/components/AnimatedBackground2.jsx",
        lineNumber: 272,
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
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedBackground2$2e$jsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/AnimatedBackground2.jsx [ssr] (ecmascript)");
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$AnimatedBackground2$2e$jsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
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

//# sourceMappingURL=%5Broot-of-the-server%5D__3ab0ab93._.js.map
// import React, { useState, useEffect, useRef } from "react";
// import { io } from "socket.io-client";
// import "./Whiteboard.css"; // Import the CSS file

// export default function Whiteboard({ boardId = "default" }) {
//   // Use a single state object for drawing-related data
//   const [drawingState, setDrawingState] = useState({
//     isDrawing: false,
//     lastPosition: null,
//   });
//   const [socket, setSocket] = useState(null);
//   const canvasRef = useRef(null);
//   const ctxRef = useRef(null);

//   useEffect(() => {
//     // Connect to the socket server
//     const s = io("http://localhost:3000/whiteboard", { query: { boardId } });
//     setSocket(s);

//     // Set up canvas context and event listeners
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext("2d", { willReadFrequently: true });
//     ctxRef.current = ctx; // Store the context in a ref for easy access
//     ctx.lineJoin = "round";
//     ctx.lineCap = "round";
//     ctx.lineWidth = 3;

//     // Handle canvas resizing
//     const resizeCanvas = () => {
//       const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
//       canvas.width = canvas.offsetWidth;
//       canvas.height = canvas.offsetHeight;
//       ctx.putImageData(img, 0, 0);
//     };
//     resizeCanvas();
//     window.addEventListener("resize", resizeCanvas);

//     // Listen for remote events
//     s.on("draw:stroke", drawStroke);
//     s.on("draw:clear", clearCanvas);

//     // Clean up on component unmount
//     return () => {
//       window.removeEventListener("resize", resizeCanvas);
//       s.disconnect();
//     };
//   }, [boardId]);

//   // --- Drawing functions ---
//   const drawStroke = ({ points }) => {
//     const ctx = ctxRef.current;
//     if (!ctx) return;
//     ctx.beginPath();
//     points.forEach((p, i) => {
//       if (i === 0) {
//         ctx.moveTo(p.x, p.y);
//       } else {
//         ctx.lineTo(p.x, p.y);
//       }
//     });
//     ctx.stroke();
//   };

//   const clearCanvas = () => {
//     const canvas = canvasRef.current;
//     if (!canvas) return;
//     const ctx = ctxRef.current;
//     ctx.clearRect(0, 0, canvas.width, canvas.height);
//   };

//   // --- Mouse event handlers ---
//   const handleDown = (e) => {
//     setDrawingState({
//       isDrawing: true,
//       lastPosition: { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY },
//     });
//   };

//   const handleUp = () => {
//     setDrawingState({ isDrawing: false, lastPosition: null });
//   };

//   const handleMove = (e) => {
//     const { isDrawing, lastPosition } = drawingState;
//     if (!isDrawing || !lastPosition) {
//       return;
//     }

//     const currentPosition = {
//       x: e.nativeEvent.offsetX,
//       y: e.nativeEvent.offsetY,
//     };
//     const points = [lastPosition, currentPosition];

//     // Draw on the local canvas
//     drawStroke({ points });

//     // Emit the stroke data to the server
//     socket?.emit("draw:stroke", { points });

//     // Update the last position
//     setDrawingState((prevState) => ({
//       ...prevState,
//       lastPosition: currentPosition,
//     }));
//   };

//   const handleClearClick = () => {
//     clearCanvas();
//     socket?.emit("draw:clear");
//   };

//   return (
//     <div className="whiteboard-main">
//       <div className="whiteboard-container">
//         <h3 className="whiteboard-title">Whiteboard</h3>
//         <button onClick={handleClearClick} className="clear-button">
//           Clear
//         </button>
//         <div className="canvas-wrapper">
//           <canvas
//             ref={canvasRef}
//             onMouseDown={handleDown}
//             onMouseUp={handleUp}
//             onMouseMove={handleMove}
//             className="whiteboard-canvas"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect, useRef } from "react";
import { io } from "socket.io-client";
import {
  Pencil,
  Circle,
  Square,
  Eraser,
  PaintBucket,
} from "lucide-react";
import "./Whiteboard.css";

export default function Whiteboard({ boardId = "default" }) {
  const [drawingState, setDrawingState] = useState({
    isDrawing: false,
    lastPosition: null,
  });
  const [tool, setTool] = useState("pen");
  const [color, setColor] = useState("#000000");
  const [lineWidth, setLineWidth] = useState(3);
  const [socket, setSocket] = useState(null);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);

  useEffect(() => {
    const s = io("http://localhost:3000/whiteboard", { query: { boardId } });
    setSocket(s);

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctxRef.current = ctx;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = color;

    const resizeCanvas = () => {
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctx.putImageData(img, 0, 0);
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    s.on("draw:stroke", drawStroke);
    s.on("draw:clear", clearCanvas);
    s.on("draw:circle", drawCircle);
    s.on("draw:square", drawSquare);

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      s.disconnect();
    };
  }, [boardId]);

  // --- Drawing functions ---
  const drawStroke = ({ points, color, lineWidth }) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    points.forEach((p, i) => {
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  };

  const drawCircle = ({ start, end, color, lineWidth }) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const radius = Math.sqrt(
      Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2)
    );
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI);
    ctx.stroke();
  };

  const drawSquare = ({ start, end, color, lineWidth }) => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    const width = end.x - start.x;
    const height = end.y - start.y;
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.strokeRect(start.x, start.y, width, height);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = ctxRef.current;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  // --- Mouse events ---
  const handleDown = (e) => {
    setDrawingState({
      isDrawing: true,
      lastPosition: { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY },
    });
  };

  const handleUp = (e) => {
    const { isDrawing, lastPosition } = drawingState;
    if (!isDrawing || !lastPosition) return;

    const end = { x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY };

    if (tool === "circle") {
      drawCircle({ start: lastPosition, end, color, lineWidth });
      socket?.emit("draw:circle", { start: lastPosition, end, color, lineWidth });
    } else if (tool === "square") {
      drawSquare({ start: lastPosition, end, color, lineWidth });
      socket?.emit("draw:square", { start: lastPosition, end, color, lineWidth });
    }

    setDrawingState({ isDrawing: false, lastPosition: null });
  };

  const handleMove = (e) => {
    const { isDrawing, lastPosition } = drawingState;
    if (!isDrawing || !lastPosition || tool !== "pen") return;

    const currentPosition = {
      x: e.nativeEvent.offsetX,
      y: e.nativeEvent.offsetY,
    };
    const points = [lastPosition, currentPosition];
    drawStroke({ points, color, lineWidth });
    socket?.emit("draw:stroke", { points, color, lineWidth });
    setDrawingState((prev) => ({ ...prev, lastPosition: currentPosition }));
  };

  const handleClearClick = () => {
    clearCanvas();
    socket?.emit("draw:clear");
  };

  return (
    <div className="whiteboard-main">
      <div className="whiteboard-toolbar">
        <button
          className={tool === "pen" ? "active" : ""}
          onClick={() => setTool("pen")}
        >
          <Pencil size={18} /> Pen
        </button>
        <button
          className={tool === "circle" ? "active" : ""}
          onClick={() => setTool("circle")}
        >
          <Circle size={18} /> Circle
        </button>
        <button
          className={tool === "square" ? "active" : ""}
          onClick={() => setTool("square")}
        >
          <Square size={18} /> Rectangle
        </button>
        <div className="color-picker">
          <PaintBucket size={18} />
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </div>
        <div className="line-width">
          <label>Size</label>
          <input
            type="range"
            min="1"
            max="10"
            value={lineWidth}
            onChange={(e) => setLineWidth(Number(e.target.value))}
          />
        </div>
        <button onClick={handleClearClick} className="clear-button">
          <Eraser size={18} /> Clear
        </button>
      </div>

      <div className="whiteboard-container">
        <canvas
          ref={canvasRef}
          onMouseDown={handleDown}
          onMouseUp={handleUp}
          onMouseMove={handleMove}
          className="whiteboard-canvas"
        />
      </div>
    </div>
  );
}

import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  useCallback,
} from "react";

// --- ثابت‌ها بدون تغییر ---
const PROXIMITY_RADIUS = 300;
const HORIZONTAL_PADDING = 70;
const NEURON_POSITION_JITTER = 100;
const CONNECTION_PROBABILITY = 0.6;
const NEURON_MIN_RADIUS = 6;
const NEURON_RANDOM_RADIUS = 3;

const InteractiveNeuralNetwork = () => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const svgRef = useRef(null);

  // Ref ها برای نگهداری داده‌ها بدون ایجاد رندر مجدد
  const neuronsRef = useRef([]);
  const connectionsRef = useRef([]);
  const neuronElementsRef = useRef(new Map()); // Map: neuron.id -> <circle> element
  const connectionElementsRef = useRef(new Map()); // Map: conn.id -> <line> element
  const connectionsByNeuronId = useRef(new Map()); // Map: neuron.id -> [connection1, connection2, ...]
  const activeNeuronIdRef = useRef(null);
  const animationFrameId = useRef(null);

  // --- افکت برای بروزرسانی ابعاد ---
  useEffect(() => {
    const updateDimensions = () => {
      if (svgRef.current) {
        const { width, height } = svgRef.current.getBoundingClientRect();
        // فقط در صورت تغییر واقعی ابعاد، state را آپدیت کن
        if (width !== dimensions.width || height !== dimensions.height) {
          setDimensions({ width, height });
        }
      }
    };
    // یک بار در ابتدا اجرا شود
    updateDimensions();
    const resizeObserver = new ResizeObserver(updateDimensions);
    if (svgRef.current) resizeObserver.observe(svgRef.current);
    return () => resizeObserver.disconnect();
  }, [dimensions.width, dimensions.height]); // وابستگی برای اطمینان از اجرای مجدد در صورت نیاز

  // --- تولید ساختار شبکه (فقط یک بار یا هنگام تغییر ابعاد) ---
  const generatedData = useMemo(() => {
    if (dimensions.width === 0 || dimensions.height === 0) return null;

    const layerNeuronCounts = [7, 7, 10, 9, 6];
    const layerColors = [
      "text-cyan-400",
      "text-blue-500",
      "text-indigo-500",
      "text-purple-500",
      "text-pink-500",
    ];
    const generatedLayers = [];
    const availableWidth = dimensions.width - HORIZONTAL_PADDING * 2;
    const spaceBetweenLayers = availableWidth / (layerNeuronCounts.length - 1);

    layerNeuronCounts.forEach((count, i) => {
      const layer = [];
      const neuronSpacing = dimensions.height / (count + 1);
      for (let j = 0; j < count; j++) {
        layer.push({
          id: `l${i}-n${j}`,
          baseX:
            HORIZONTAL_PADDING +
            i * spaceBetweenLayers +
            (Math.random() - 0.5) * NEURON_POSITION_JITTER,
          baseY:
            neuronSpacing * (j + 1) +
            (Math.random() - 0.5) * NEURON_POSITION_JITTER,
          size: Math.random() * NEURON_RANDOM_RADIUS + NEURON_MIN_RADIUS,
          color: layerColors[i],
          delay: `${(Math.random() * 2).toFixed(1)}s`,
        });
      }
      generatedLayers.push(layer);
    });

    const generatedConnections = [];
    const newConnectionsByNeuronId = new Map();

    for (let i = 0; i < generatedLayers.length - 1; i++) {
      for (const startNeuron of generatedLayers[i]) {
        for (const endNeuron of generatedLayers[i + 1]) {
          if (Math.random() < CONNECTION_PROBABILITY) {
            const connection = {
              id: `c-${startNeuron.id}-${endNeuron.id}`,
              startNeuron,
              endNeuron,
            };
            generatedConnections.push(connection);

            // ذخیره اتصالات برای دسترسی سریع
            if (!newConnectionsByNeuronId.has(startNeuron.id))
              newConnectionsByNeuronId.set(startNeuron.id, []);
            if (!newConnectionsByNeuronId.has(endNeuron.id))
              newConnectionsByNeuronId.set(endNeuron.id, []);
            newConnectionsByNeuronId.get(startNeuron.id).push(connection);
            newConnectionsByNeuronId.get(endNeuron.id).push(connection);
          }
        }
      }
    }

    const allNeurons = generatedLayers.flat();
    neuronsRef.current = allNeurons;
    connectionsRef.current = generatedConnections;
    connectionsByNeuronId.current = newConnectionsByNeuronId;

    return { neurons: allNeurons, connections: generatedConnections };
  }, [dimensions.width, dimensions.height]);

  // --- افکت اصلی برای مدیریت رویدادهای موس و انیمیشن ---
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || !generatedData) return;

    const handleMouseMove = (e) => {
      const rect = svg.getBoundingClientRect();
      const mousePos = { x: e.clientX - rect.left, y: e.clientY - rect.top };

      // لغو فریم انیمیشن قبلی برای جلوگیری از محاسبات اضافی
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }

      animationFrameId.current = requestAnimationFrame(() => {
        let closestNeuronId = null;
        let minDistance = PROXIMITY_RADIUS;

        for (const neuron of neuronsRef.current) {
          const dx = mousePos.x - neuron.baseX;
          const dy = mousePos.y - neuron.baseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < minDistance) {
            minDistance = distance;
            closestNeuronId = neuron.id;
          }
        }

        const prevActiveNeuronId = activeNeuronIdRef.current;
        if (prevActiveNeuronId !== closestNeuronId) {
          // غیرفعال کردن نورون قبلی
          if (prevActiveNeuronId) {
            const prevNeuronData = neuronsRef.current.find(
              (n) => n.id === prevActiveNeuronId,
            );
            const prevNeuronEl =
              neuronElementsRef.current.get(prevActiveNeuronId);
            if (prevNeuronData && prevNeuronEl) {
              prevNeuronEl.style.transform = `scale(1)`;
              prevNeuronEl.setAttribute(
                "class",
                `${prevNeuronData.color} drop-shadow-[0_0_6px_currentColor] animate-pulse transition-all duration-300 ease-out`,
              );
              prevNeuronEl.setAttribute("cx", prevNeuronData.baseX);
              prevNeuronEl.setAttribute("cy", prevNeuronData.baseY);

              // بازگرداندن اتصالات به حالت اولیه
              const connectionsToReset =
                connectionsByNeuronId.current.get(prevActiveNeuronId) || [];
              connectionsToReset.forEach((conn) => {
                const lineEl = connectionElementsRef.current.get(conn.id);
                if (!lineEl) return;
                if (conn.startNeuron.id === prevActiveNeuronId) {
                  lineEl.setAttribute("x1", conn.startNeuron.baseX);
                  lineEl.setAttribute("y1", conn.startNeuron.baseY);
                }
                if (conn.endNeuron.id === prevActiveNeuronId) {
                  lineEl.setAttribute("x2", conn.endNeuron.baseX);
                  lineEl.setAttribute("y2", conn.endNeuron.baseY);
                }
              });
            }
          }

          // فعال کردن نورون جدید
          if (closestNeuronId) {
            const newNeuronData = neuronsRef.current.find(
              (n) => n.id === closestNeuronId,
            );
            const newNeuronEl = neuronElementsRef.current.get(closestNeuronId);
            if (newNeuronData && newNeuronEl) {
              newNeuronEl.style.transform = `scale(1.8)`;
              newNeuronEl.setAttribute(
                "class",
                `${newNeuronData.color} drop-shadow-[0_0_12px_currentColor] animate-pulse transition-all duration-300 ease-out`,
              );
            }
          }
          activeNeuronIdRef.current = closestNeuronId;
        }

        // حرکت دادن نورون فعال و اتصالاتش
        if (activeNeuronIdRef.current) {
          const activeNeuronEl = neuronElementsRef.current.get(
            activeNeuronIdRef.current,
          );
          if (activeNeuronEl) {
            activeNeuronEl.setAttribute("cx", mousePos.x);
            activeNeuronEl.setAttribute("cy", mousePos.y);
            activeNeuronEl.style.transformOrigin = `${mousePos.x}px ${mousePos.y}px`;

            const connectionsToUpdate =
              connectionsByNeuronId.current.get(activeNeuronIdRef.current) ||
              [];
            connectionsToUpdate.forEach((conn) => {
              const lineEl = connectionElementsRef.current.get(conn.id);
              if (!lineEl) return;

              if (conn.startNeuron.id === activeNeuronIdRef.current) {
                lineEl.setAttribute("x1", mousePos.x);
                lineEl.setAttribute("y1", mousePos.y);
              }
              if (conn.endNeuron.id === activeNeuronIdRef.current) {
                lineEl.setAttribute("x2", mousePos.x);
                lineEl.setAttribute("y2", mousePos.y);
              }
            });
          }
        }
      });
    };

    const handleMouseLeave = () => {
      // این منطق مشابه غیرفعال کردن نورون قبلی در handleMouseMove است
      const prevActiveNeuronId = activeNeuronIdRef.current;
      if (prevActiveNeuronId) {
        const prevNeuronData = neuronsRef.current.find(
          (n) => n.id === prevActiveNeuronId,
        );
        const prevNeuronEl = neuronElementsRef.current.get(prevActiveNeuronId);
        if (prevNeuronData && prevNeuronEl) {
          prevNeuronEl.style.transform = `scale(1)`;
          prevNeuronEl.setAttribute(
            "class",
            `${prevNeuronData.color} drop-shadow-[0_0_6px_currentColor] animate-pulse transition-all duration-300 ease-out`,
          );
          prevNeuronEl.setAttribute("cx", prevNeuronData.baseX);
          prevNeuronEl.setAttribute("cy", prevNeuronData.baseY);

          const connectionsToReset =
            connectionsByNeuronId.current.get(prevActiveNeuronId) || [];
          connectionsToReset.forEach((conn) => {
            const lineEl = connectionElementsRef.current.get(conn.id);
            if (!lineEl) return;
            if (conn.startNeuron.id === prevActiveNeuronId) {
              lineEl.setAttribute("x1", conn.startNeuron.baseX);
              lineEl.setAttribute("y1", conn.startNeuron.baseY);
            }
            if (conn.endNeuron.id === prevActiveNeuronId) {
              lineEl.setAttribute("x2", conn.endNeuron.baseY);
              lineEl.setAttribute("y2", conn.endNeuron.baseY);
            }
          });
        }
        activeNeuronIdRef.current = null;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [generatedData]); // این افکت فقط زمانی که داده‌ها تولید/تغییر می‌کنند، دوباره اجرا می‌شود

  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden opacity-50 dark:opacity-40">
      <svg ref={svgRef} className="h-full w-full">
        {generatedData && (
          <>
            <g
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-gray-400/50 dark:text-gray-500/50"
            >
              {generatedData.connections.map((conn) => (
                <line
                  key={conn.id}
                  ref={(el) => connectionElementsRef.current.set(conn.id, el)}
                  x1={conn.startNeuron.baseX}
                  y1={conn.startNeuron.baseY}
                  x2={conn.endNeuron.baseX}
                  y2={conn.endNeuron.baseY}
                />
              ))}
            </g>
            <g fill="currentColor">
              {generatedData.neurons.map((neuron) => (
                <circle
                  key={neuron.id}
                  ref={(el) => neuronElementsRef.current.set(neuron.id, el)}
                  cx={neuron.baseX}
                  cy={neuron.baseY}
                  r={neuron.size}
                  className={`${neuron.color} drop-shadow-[0_0_6px_currentColor] animate-pulse transition-all duration-300 ease-out`}
                  style={{
                    animationDelay: neuron.delay,
                    animationDuration: "6s",
                    transform: `scale(1)`,
                    transformOrigin: `${neuron.baseX}px ${neuron.baseY}px`,
                  }}
                />
              ))}
            </g>
          </>
        )}
      </svg>
    </div>
  );
};

export default InteractiveNeuralNetwork;

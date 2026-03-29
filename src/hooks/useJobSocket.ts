import { useEffect, useRef, useCallback, useState } from "react";
import type { WebSocketMessage, JobStatus, JobLogEntry } from "@/lib/types/index.ts";

interface UseJobSocketOptions {
  jobId: string | null;
  onProgress?: (status: JobStatus) => void;
  onLog?: (entry: JobLogEntry) => void;
  onComplete?: (status: JobStatus) => void;
  onError?: (error: string) => void;
}

export function useJobSocket({
  jobId,
  onProgress,
  onLog,
  onComplete,
  onError,
}: UseJobSocketOptions) {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const [isConnected, setIsConnected] = useState(false);

  const connect = useCallback(() => {
    if (!jobId) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws/jobs/${jobId}`;

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.addEventListener("open", () => {
      setIsConnected(true);
    });

    ws.addEventListener("message", (event: MessageEvent) => {
      try {
        const message = JSON.parse(event.data as string) as WebSocketMessage;

        switch (message.type) {
          case "progress":
            onProgress?.(message.payload as JobStatus);
            break;
          case "log":
            onLog?.(message.payload as JobLogEntry);
            break;
          case "complete":
            onComplete?.(message.payload as JobStatus);
            break;
          case "error":
            onError?.(String(message.payload));
            break;
        }
      } catch {
        console.error("Failed to parse WebSocket message");
      }
    });

    ws.addEventListener("close", () => {
      setIsConnected(false);
      reconnectTimeoutRef.current = setTimeout(() => {
        connect();
      }, 3000);
    });

    ws.addEventListener("error", () => {
      ws.close();
    });
  }, [jobId, onProgress, onLog, onComplete, onError]);

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    if (wsRef.current) {
      wsRef.current.close();
    }
  }, []);

  return { isConnected, disconnect };
}

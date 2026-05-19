// frontend/src/hooks/useTelemetry.ts
import { useState, useEffect, useRef, useCallback } from 'react';

export type TelemetryData = {
  cpu_temp: number;
  network_load: number;
  memory_usage: number;
  system_status: string;
  time?: string;
};

export function useTelemetry(url: string, maxHistory: number = 20) {
  const [data, setData] = useState<TelemetryData>({
    cpu_temp: 0,
    network_load: 0,
    memory_usage: 0,
    system_status: "WAITING...",
  });
  
  const [history, setHistory] = useState<TelemetryData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const connect = useCallback(() => {
    try {
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setError(null);
      };

      ws.onmessage = (event) => {
        const parsedData = JSON.parse(event.data);
        
        const now = new Date();
        const timeString = now.toLocaleTimeString('ja-JP', { hour12: false });
        const dataWithTime = { ...parsedData, time: timeString };

        setData(dataWithTime);
        
        setHistory(prev => {
          const newHistory = [...prev, dataWithTime];
          if (newHistory.length > maxHistory) {
            return newHistory.slice(newHistory.length - maxHistory);
          }
          return newHistory;
        });
      };

      ws.onclose = () => {
        setIsConnected(false);
        setTimeout(() => {
          connect();
        }, 3000);
      };

      ws.onerror = () => {
        setError("Connection error occurred.");
        ws.close();
      };
    } catch (err) {
      setError("Failed to establish connection.");
    }
  }, [url, maxHistory]);

  useEffect(() => {
    connect();
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [connect]);

  return { data, history, isConnected, error };
}
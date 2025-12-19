import { useState, useCallback, useRef } from 'react';
import { useStartStreamMutation } from '@/services/ai';
import { type AIChatChunk } from '@/api/ai';

export function useStreamingChat() {
  const [streamData, setStreamData] = useState<AIChatChunk[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);

  // 使用 mutation 来管理请求的生命周期
  const startStreamMutation = useStartStreamMutation();

  // 使用 ref 来存储最新的 streamData，避免闭包问题
  const streamDataRef = useRef<AIChatChunk[]>([]);
  streamDataRef.current = streamData;

  const startStream = useCallback((url: string, body: any) => {
    setIsStreaming(true);
    setStreamData([]); // 清空旧数据

    startStreamMutation.mutate(
      {
        url,
        body,
        onChunk: (chunk) => {
          // 使用函数式更新，确保总是基于最新的状态
          setStreamData(prev => [...prev, chunk]);
        },
        onError: () => {
          setIsStreaming(false);
        },
        onClose: () => {
          setIsStreaming(false);
        },
      },
      {
        onSuccess: (result, variables) => {
          // 从 mutation 的 result 中获取我们附加的 controller
          const controller = (result as any)?.controller;
          // 你可以将 controller 存储在 ref 中，以便在 stopStream 中使用
          (startStream as any).currentController = controller;
        },
      }
    );
  }, [startStreamMutation]);

  const stopStream = useCallback(() => {
    const controller = (startStreamMutation as any).currentController;
    if (controller) {
      controller.abort();
    }
    setIsStreaming(false);
  }, [startStreamMutation]);

  return {
    streamData,
    isStreaming,
    startStream,
    stopStream,
    error: startStreamMutation.error,
  };
}

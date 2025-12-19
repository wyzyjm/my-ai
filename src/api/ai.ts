import { fetchEventSource } from '@microsoft/fetch-event-source';

// 定义流式数据块的类型
export interface AIChatChunk {
  id: string;
  text: string;
  finished: boolean;
}

/**
 * 发起流式 AI 聊天请求 (使用 @microsoft/fetch-event-source)
 * @param prompt - 用户输入的提示词
 * @param onChunk - 接收到数据块时的回调
 * @param onError - 错误回调
 * @param onClose - 结束回调
 * @returns 包含 abort 方法的控制器
 */
export const streamChat = (
  url: string,
  body: any,
  onChunk: (chunk: AIChatChunk) => void,
  onError?: (error: Error) => void,
  onClose?: () => void
) => {
  const controller = new AbortController();
  const token = localStorage.getItem('token') || '';
  fetchEventSource(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'text/event-stream', // 明确告诉服务器我们接受 SSE
      token: `Bearer ${token}`,
    },
    body: JSON.stringify(body),
    signal: controller.signal, // 关联 AbortController

    // 当连接成功建立时调用
    async onopen(response) {
      if (response.ok && response.headers.get('content-type') === 'text/event-stream') {
        console.log('Stream connection opened.');
        return; // 一切正常
      }
      // 如果服务器返回了错误状态码
      throw new Error(`Failed to connect, status: ${response.status}`);
    },

    // 当收到一个消息时调用 (对应 SSE 的 'message' 事件)
    onmessage(event) {
      const dataStr = event.data;
      if (dataStr === '[DONE]') {
        console.log('Stream finished by server.');
        onClose?.();
        controller.abort(); // 服务器通知结束，我们主动关闭连接
        return;
      }
      try {
        const parsedData = JSON.parse(dataStr) as AIChatChunk;
        onChunk(parsedData);
      } catch (e) {
        console.error('Failed to parse JSON:', dataStr, e);
      }
    },

    // 当发生错误时调用 (网络错误、onopen 抛出的错误等)
    onerror(err) {
      console.error('Stream error:', err);
      onError?.(new Error('Stream connection failed.'));
      // 默认情况下，fetchEventSource 会自动重试。
      controller.abort(); // 停止重试
    },

    // 当连接关闭时调用 (无论是正常关闭还是错误后关闭)
    onclose() {
      console.log('Stream connection closed.');
      // 注意：onerror 后也会触发 onclose，所以 onClose 的逻辑要小心重复执行
      // 在我们的架构里，onClose 主要用于标记“正常结束”
    },
  });

  // 返回控制器，让外部可以中止请求
  return {
    abort: () => controller.abort(),
  };
};

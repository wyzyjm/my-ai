import { useMutation } from '@tanstack/react-query';
import { streamChat, type AIChatChunk } from '@/api/ai';

// 这个 mutation 只负责“启动”流
type props = {
  url: string;
  body: any;
  onChunk: (chunk: AIChatChunk) => void;
  onError: (error: Error) => void;
  onClose: () => void;
};
export const useStartStreamMutation = () => {
  return useMutation<void, Error, props>({
    mutationFn: (options) => {
      const { url, body, onChunk, onError, onClose } = options;
      return new Promise((resolve, reject) => {
        const allurl = `${import.meta.env.VITE_API_BASE_INS}${url}`
      const controller = streamChat(allurl, body, onChunk, (error) => {
        onError(error);
        reject(error);
      }, () => {
        onClose();
        resolve();
      });
        (resolve as any).controller = controller;
      });
    },
  });
};

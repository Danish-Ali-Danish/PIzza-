import React, { useEffect, useState } from 'react';
import { XIcon, PizzaIcon } from '../icons/IconCollection';

interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error';
}

// Simple event emitter
class EventEmitter {
  private listeners: { [key: string]: Function[] } = {};

  on(event: string, callback: Function) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, ...args: any[]) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(...args));
    }
  }
}

const emitter = new EventEmitter();

export const toast = {
  show: (message: string, type: 'success' | 'error' = 'success') => {
    emitter.emit('show', message, type);
  },
};

const Toast: React.FC<ToastMessage & { onDismiss: () => void }> = ({ message, type, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      handleDismiss();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(onDismiss, 300);
  };

  const bgColor = type === 'success' ? 'bg-green-500/90' : 'bg-brand-red/90';

  return (
    <div className={`transition-all duration-300 ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}>
      <div className={`${bgColor} text-white rounded-lg shadow-2xl flex items-center p-4 min-w-[300px]`}>
        <div className="mr-3">
          <PizzaIcon className="w-6 h-6 text-brand-gold" />
        </div>
        <p className="flex-1 text-sm font-semibold">{message}</p>
        <button onClick={handleDismiss} className="ml-4 p-1 rounded-full hover:bg-white/20">
          <XIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const showHandler = (message: string, type: 'success' | 'error') => {
      setToasts(prev => [...prev, { id: Date.now(), message, type }]);
    };

    emitter.on('show', showHandler);
  }, []);
  
  const handleDismiss = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 space-y-3">
        {toasts.map(t => (
            <Toast key={t.id} {...t} onDismiss={() => handleDismiss(t.id)} />
        ))}
    </div>
  );
};


export default ToastContainer;
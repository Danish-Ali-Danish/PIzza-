
import React, { useState, useRef, useEffect } from 'react';
import type { Order, ChatMessage } from '../../types';
import { OrderStatus } from '../../types';
import { mockOrders } from '../../constants';
import Button from '../ui/Button';
import { XIcon, SendIcon } from '../icons/IconCollection';
import { useAuth } from '../../contexts/AuthContext';
import { useSearch } from '../../contexts/SearchContext';

const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const statusStyles = {
    [OrderStatus.Pending]: 'bg-yellow-500/20 text-yellow-500 dark:text-yellow-400',
    [OrderStatus.Preparing]: 'bg-blue-500/20 text-blue-500 dark:text-blue-400',
    [OrderStatus.Delivered]: 'bg-green-500/20 text-green-500 dark:text-green-400',
    [OrderStatus.Cancelled]: 'bg-red-500/20 text-red-500 dark:text-red-400',
  };
  return (
    <span className={`px-3 py-1 text-xs rounded-full font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

const ChatModule: React.FC<{ order: Order }> = ({ order }) => {
    const { currentUser } = useAuth();
    const [messages, setMessages] = useState<ChatMessage[]>(order.chatHistory || []);
    const [newMessage, setNewMessage] = useState('');
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (newMessage.trim() === '' || !currentUser) return;
        
        const message: ChatMessage = {
            id: Date.now(),
            sender: 'Admin',
            text: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            avatarUrl: currentUser.avatarUrl,
        };
        setMessages([...messages, message]);
        setNewMessage('');
    };

    if (!order.driver) {
        return <p className="text-center text-sm text-brand-text-secondary-light dark:text-brand-text-secondary py-4">No driver assigned to this order.</p>;
    }

    return (
        <div className="flex flex-col h-full">
            <h3 className="font-semibold mb-2">Live Chat with Driver ({order.driver.name})</h3>
            <div className="flex-1 bg-gray-100 dark:bg-brand-dark/50 rounded-lg p-3 space-y-4 overflow-y-auto">
                {messages.map(msg => (
                    <div key={msg.id} className={`flex items-start gap-3 ${msg.sender === 'Admin' ? 'flex-row-reverse' : ''}`}>
                        <img src={msg.avatarUrl} className="w-8 h-8 rounded-full" />
                        <div className={`p-3 rounded-lg max-w-xs ${msg.sender === 'Admin' ? 'bg-brand-orange/20' : 'bg-brand-surface-light dark:bg-brand-surface'}`}>
                            <p className="text-sm">{msg.text}</p>
                            <p className={`text-xs text-brand-text-secondary-light dark:text-brand-text-secondary mt-1 ${msg.sender === 'Admin' ? 'text-right' : 'text-left'}`}>{msg.timestamp}</p>
                        </div>
                    </div>
                ))}
                <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="mt-4 flex items-center gap-2">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                />
                <button type="submit" className="p-2 rounded-lg bg-brand-orange hover:bg-brand-red transition-colors">
                    <SendIcon className="w-5 h-5 text-white" />
                </button>
            </form>
        </div>
    );
};

const OrderDetailDrawer: React.FC<{ order: Order | null; onClose: () => void }> = ({ order, onClose }) => {
    if (!order) return null;

    const [activeTab, setActiveTab] = useState<'details' | 'chat'>('details');

    return (
        <div className="fixed inset-0 bg-black/60 z-40" onClick={onClose}>
            <div 
                className="fixed top-0 right-0 h-full w-full max-w-lg bg-brand-light-secondary dark:bg-brand-dark-secondary shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out"
                onClick={(e) => e.stopPropagation()}
                style={{ transform: order ? 'translateX(0)' : 'translateX(100%)' }}
            >
                <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-montserrat">Order #{order.id}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-brand-text-light dark:hover:text-white"><XIcon/></button>
                </div>
                
                <div className="border-b border-gray-200 dark:border-gray-800">
                    <nav className="flex space-x-4 px-6">
                        <button onClick={() => setActiveTab('details')} className={`py-3 px-1 text-sm font-medium transition-colors ${activeTab === 'details' ? 'border-b-2 border-brand-orange text-brand-orange' : 'text-brand-text-secondary-light dark:text-brand-text-secondary hover:text-brand-text-light dark:hover:text-white'}`}>Details</button>
                        <button onClick={() => setActiveTab('chat')} className={`py-3 px-1 text-sm font-medium transition-colors ${activeTab === 'chat' ? 'border-b-2 border-brand-orange text-brand-orange' : 'text-brand-text-secondary-light dark:text-brand-text-secondary hover:text-brand-text-light dark:hover:text-white'}`}>Chat</button>
                    </nav>
                </div>

                <div className="flex-1 p-6 overflow-y-auto">
                    {activeTab === 'details' && (
                        <div className="space-y-6">
                            <div>
                                <h3 className="font-semibold mb-2">Customer Details</h3>
                                <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">{order.customerName}</p>
                                <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">{order.address}</p>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-2">Order Summary</h3>
                                {order.items.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 dark:border-gray-800">
                                        <div className="flex items-center">
                                            <img src={item.imageUrl} className="w-12 h-12 rounded-md mr-4" />
                                            <div>
                                                <p>{item.name}</p>
                                                <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary">Qty: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                ))}
                                 <div className="flex justify-between font-bold pt-2 text-lg">
                                    <span>Total</span>
                                    <span>${order.totalAmount.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeTab === 'chat' && <ChatModule order={order} />}
                </div>

                <div className="p-6 border-t border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-brand-surface/50 space-x-2 text-right">
                    <Button variant="secondary">Print Invoice</Button>
                    <Button>Update Status</Button>
                </div>
            </div>
        </div>
    );
};

const OrdersView: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>(mockOrders);
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [statusFilter, setStatusFilter] = useState<OrderStatus | 'All'>('All');
    const [dateFilter, setDateFilter] = useState({ start: '', end: '' });
    const { searchQuery } = useSearch();

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDateFilter(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const filteredOrders = orders.filter(order => {
        const searchLower = searchQuery.toLowerCase();
        const searchMatch = !searchQuery ||
            order.customerName.toLowerCase().includes(searchLower) ||
            order.id.toLowerCase().includes(searchLower);

        const statusMatch = statusFilter === 'All' || order.status === statusFilter;
        
        const startDateMatch = !dateFilter.start || order.date >= dateFilter.start;
        const endDateMatch = !dateFilter.end || order.date <= dateFilter.end;

        return searchMatch && statusMatch && startDateMatch && endDateMatch;
    });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-montserrat">Orders Management</h1>
      
      <div className="flex flex-wrap items-center justify-end gap-x-6 gap-y-4 p-4 bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center">
            <label htmlFor="status-filter" className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mr-2 whitespace-nowrap">Status:</label>
            <select 
                id="status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as OrderStatus | 'All')}
                className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
            >
                <option value="All">All Statuses</option>
                {Object.values(OrderStatus).map(status => (
                    <option key={status} value={status}>{status}</option>
                ))}
            </select>
        </div>
        <div className="flex items-center gap-2">
            <label htmlFor="start-date" className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary whitespace-nowrap">From:</label>
            <input 
                type="date"
                id="start-date"
                name="start"
                value={dateFilter.start}
                onChange={handleDateChange}
                className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
            />
        </div>
         <div className="flex items-center gap-2">
            <label htmlFor="end-date" className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary whitespace-nowrap">To:</label>
            <input 
                type="date"
                id="end-date"
                name="end"
                value={dateFilter.end}
                onChange={handleDateChange}
                className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
            />
        </div>
      </div>

      <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
            <tr>
              <th className="p-4 font-semibold">Order ID</th>
              <th className="p-4 font-semibold">Customer</th>
              <th className="p-4 font-semibold">Total</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? filteredOrders.map(order => (
              <tr key={order.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                <td className="p-4 font-mono text-brand-orange">{order.id}</td>
                <td className="p-4 font-medium">{order.customerName}</td>
                <td className="p-4">${order.totalAmount.toFixed(2)}</td>
                <td className="p-4"><OrderStatusBadge status={order.status} /></td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{order.date}</td>
                <td className="p-4">
                  <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => setSelectedOrder(order)}>
                    View Details
                  </Button>
                </td>
              </tr>
            )) : (
                <tr>
                    <td colSpan={6} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                         {searchQuery ? `No orders found for "${searchQuery}".` : "No orders found matching your criteria."}
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
      <OrderDetailDrawer order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </div>
  );
};

export default OrdersView;

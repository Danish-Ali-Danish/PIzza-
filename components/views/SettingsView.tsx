import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { toast } from '../ui/Toast';
import { useAuth } from '../../contexts/AuthContext';

const ToggleSwitch: React.FC<{ label: string; enabled: boolean; setEnabled: (e: boolean) => void; disabled?: boolean; }> = ({ label, enabled, setEnabled, disabled = false }) => (
    <label className={`flex items-center justify-between ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}>
        <span className="text-brand-text-secondary-light dark:text-brand-text-secondary">{label}</span>
        <div className="relative">
            <input type="checkbox" className="sr-only" checked={enabled} onChange={() => setEnabled(!enabled)} disabled={disabled} />
            <div className={`block w-14 h-8 rounded-full transition ${enabled ? 'bg-brand-orange' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${enabled ? 'transform translate-x-6' : ''}`}></div>
        </div>
    </label>
);

const SettingsView: React.FC = () => {
    const [notifications, setNotifications] = useState({ newOrder: true, orderStatus: true, lowStock: false });
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageSettings');

    const handleSave = () => {
        toast.show('⚙️ Settings saved successfully!');
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <h1 className="text-3xl font-montserrat">System Settings</h1>

            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Restaurant Info</h2>
                <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Restaurant Name</label>
                            <input type="text" defaultValue="FireSlice Pizza" disabled={!canManage} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 disabled:opacity-70" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Contact Phone</label>
                            <input type="tel" defaultValue="555-123-4567" disabled={!canManage} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 disabled:opacity-70" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Address</label>
                        <input type="text" defaultValue="123 Pizza Lane, Flavor Town" disabled={!canManage} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 disabled:opacity-70" />
                    </div>
                </form>
            </Card>

            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Payment Methods</h2>
                <div className="space-y-4">
                    <ToggleSwitch label="Accept Credit Cards" enabled={true} setEnabled={() => {}} disabled={!canManage} />
                    <ToggleSwitch label="Accept PayPal" enabled={true} setEnabled={() => {}} disabled={!canManage} />
                    <ToggleSwitch label="Accept Cash on Delivery" enabled={false} setEnabled={() => {}} disabled={!canManage} />
                </div>
            </Card>
            
            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">Notification Settings</h2>
                 <div className="space-y-4">
                    <ToggleSwitch label="Email on New Order" enabled={notifications.newOrder} setEnabled={(e) => setNotifications(p => ({...p, newOrder: e}))} disabled={!canManage} />
                    <ToggleSwitch label="Email on Order Status Change" enabled={notifications.orderStatus} setEnabled={(e) => setNotifications(p => ({...p, orderStatus: e}))} disabled={!canManage} />
                    <ToggleSwitch label="Email for Low Stock Alerts" enabled={notifications.lowStock} setEnabled={(e) => setNotifications(p => ({...p, lowStock: e}))} disabled={!canManage} />
                </div>
            </Card>
            
            <div className="flex justify-end pt-4">
                 <Button onClick={handleSave} disabled={!canManage} title={!canManage ? "You don't have permission to change settings" : ""}>Save All Changes</Button>
            </div>
        </div>
    );
};

export default SettingsView;
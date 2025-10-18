import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { toast } from '../ui/Toast';
import {
    PizzaIcon, TruckIcon, OfferIcon, StarIcon, UsersIcon, SettingsIcon,
    MapIcon, ReportsIcon, GalleryIcon, InventoryIcon, RolesIcon, DollarSignIcon,
    SearchIcon, SunIcon, MoonIcon, LogoutIcon
} from '../icons/IconCollection';
import { OrderStatus } from '../../types';

// Self-contained components for demonstration, as other files cannot be modified.

const ToggleSwitch: React.FC<{ label: string; enabled: boolean; setEnabled: (e: boolean) => void; }> = ({ label, enabled, setEnabled }) => (
    <label className="flex items-center justify-between cursor-pointer">
        <span className="text-brand-text-secondary-light dark:text-brand-text-secondary">{label}</span>
        <div className="relative">
            <input type="checkbox" className="sr-only" checked={enabled} onChange={() => setEnabled(!enabled)} />
            <div className={`block w-14 h-8 rounded-full transition ${enabled ? 'bg-brand-orange' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
            <div className={`dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition-transform ${enabled ? 'transform translate-x-6' : ''}`}></div>
        </div>
    </label>
);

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

const ColorSwatch: React.FC<{ name: string; hex: string; className: string; children?: React.ReactNode }> = ({ name, hex, className, children }) => (
    <div className="flex flex-col items-center">
        <div className={`w-20 h-20 rounded-lg shadow-md flex items-center justify-center ${className}`}>
            {children}
        </div>
        <p className="mt-2 text-sm font-semibold">{name}</p>
        <p className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary">{hex}</p>
    </div>
);

const allIcons = [
    { name: 'Pizza', Icon: PizzaIcon }, { name: 'Truck', Icon: TruckIcon }, { name: 'Offer', Icon: OfferIcon },
    { name: 'Star', Icon: StarIcon }, { name: 'Users', Icon: UsersIcon }, { name: 'Settings', Icon: SettingsIcon },
    { name: 'Map', Icon: MapIcon }, { name: 'Reports', Icon: ReportsIcon }, { name: 'Gallery', Icon: GalleryIcon },
    { name: 'Inventory', Icon: InventoryIcon }, { name: 'Roles', Icon: RolesIcon }, { name: 'Dollar', Icon: DollarSignIcon },
    { name: 'Search', Icon: SearchIcon }, { name: 'Sun', Icon: SunIcon }, { name: 'Moon', Icon: MoonIcon }, { name: 'Logout', Icon: LogoutIcon }
];


const DesignSystemView: React.FC = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const [toggle, setToggle] = useState(false);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-montserrat">Design System</h1>
            <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">
                This page showcases the core UI components and styles used throughout the FireSlice dashboard.
            </p>

            {/* Colors */}
            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Color Palette</h2>
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Accents</h3>
                         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            <ColorSwatch name="Orange" hex="#FF6B35" className="bg-brand-orange" />
                            <ColorSwatch name="Red" hex="#D72638" className="bg-brand-red" />
                            <ColorSwatch name="Gold" hex="#EFB810" className="bg-brand-gold" />
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4">Dark Theme</h3>
                         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            <ColorSwatch name="Dark" hex="#121212" className="bg-brand-dark" />
                            <ColorSwatch name="Dark Secondary" hex="#1E1E1E" className="bg-brand-dark-secondary" />
                            <ColorSwatch name="Surface" hex="#2a2a2a" className="bg-brand-surface" />
                            <ColorSwatch name="Text" hex="#E0E0E0" className="bg-brand-text" />
                            <ColorSwatch name="Text Secondary" hex="#A0A0A0" className="bg-brand-text-secondary" />
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4">Light Theme</h3>
                         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                            <ColorSwatch name="Light" hex="#F9FAFB" className="bg-brand-light border" />
                            <ColorSwatch name="Light Secondary" hex="#FFFFFF" className="bg-brand-light-secondary border" />
                            <ColorSwatch name="Surface" hex="#FFFFFF" className="bg-brand-surface-light border" />
                            <ColorSwatch name="Text" hex="#1F2937" className="bg-white border"><span className="text-brand-text-light font-semibold">Text</span></ColorSwatch>
                            <ColorSwatch name="Text Secondary" hex="#6B7281" className="bg-white border"><span className="text-brand-text-secondary-light font-semibold">Text</span></ColorSwatch>
                        </div>
                    </div>
                </div>
            </Card>
            
            {/* Typography */}
             <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Typography</h2>
                 <div className="space-y-4">
                     <div>
                        <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary mb-2">font-montserrat (for headings)</p>
                        <h1 className="text-4xl font-montserrat">Heading 1</h1>
                        <h2 className="text-3xl font-montserrat">Heading 2</h2>
                        <h3 className="text-2xl font-montserrat">Heading 3</h3>
                     </div>
                      <div>
                        <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary mb-2">font-poppins (for body text)</p>
                        <p className="text-lg">This is a paragraph of large body text (text-lg).</p>
                        <p>This is a standard paragraph of body text. It's used for most descriptions and content within the application.</p>
                        <p className="text-sm">This is small body text (text-sm), often used for captions or less important details.</p>
                        <p className="text-xs">This is extra-small body text (text-xs), for minor details.</p>
                     </div>
                 </div>
            </Card>

            {/* Buttons */}
            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Buttons</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-4">
                        <h3 className="font-semibold">Primary</h3>
                        <Button>Primary Button</Button>
                        <Button disabled>Disabled</Button>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold">Secondary</h3>
                        <Button variant="secondary">Secondary Button</Button>
                        <Button variant="secondary" disabled>Disabled</Button>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-semibold">Danger</h3>
                        <Button variant="danger">Danger Button</Button>
                        <Button variant="danger" disabled>Disabled</Button>
                    </div>
                </div>
            </Card>
            
            {/* Form Elements & Interactive Components */}
             <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Form Elements & Components</h2>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h3 className="font-semibold mb-2">Inputs</h3>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-brand-text-secondary-light dark:text-brand-text-secondary">Text Input</label>
                            <input type="text" placeholder="e.g. John Doe" className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-brand-text-secondary-light dark:text-brand-text-secondary">Select Menu</label>
                            <select className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                                <option>Option 1</option>
                                <option>Option 2</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1 text-brand-text-secondary-light dark:text-brand-text-secondary">Textarea</label>
                            <textarea rows={3} placeholder="Enter details..." className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"></textarea>
                        </div>
                    </div>
                     <div className="space-y-6">
                        <h3 className="font-semibold mb-2">Interactive</h3>
                        <ToggleSwitch label="Feature Toggle" enabled={toggle} setEnabled={setToggle} />
                        <div>
                            <h4 className="font-medium mb-2">Badges</h4>
                            <div className="flex flex-wrap gap-2">
                                <OrderStatusBadge status={OrderStatus.Pending} />
                                <OrderStatusBadge status={OrderStatus.Preparing} />
                                <OrderStatusBadge status={OrderStatus.Delivered} />
                                <OrderStatusBadge status={OrderStatus.Cancelled} />
                            </div>
                        </div>
                         <div>
                            <h4 className="font-medium mb-2">Modal</h4>
                            <Button variant="secondary" onClick={() => setModalOpen(true)}>Open Modal</Button>
                        </div>
                         <div>
                            <h4 className="font-medium mb-2">Toasts</h4>
                             <div className="flex space-x-2">
                                <Button variant="secondary" onClick={() => toast.show('✅ This is a success toast!')}>Success Toast</Button>
                                <Button variant="secondary" onClick={() => toast.show('❌ This is an error toast.', 'error')}>Error Toast</Button>
                            </div>
                        </div>
                     </div>
                 </div>
            </Card>

            {/* Icons */}
            <Card>
                <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">Iconography</h2>
                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-6">
                    {allIcons.map(({ name, Icon }) => (
                        <div key={name} className="flex flex-col items-center text-center">
                            <Icon className="w-8 h-8 mb-2" />
                            <p className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary">{name}</p>
                        </div>
                    ))}
                </div>
            </Card>
            
            <Modal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                title="Example Modal"
                footer={<div className="space-x-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Close</Button><Button>Confirm</Button></div>}
            >
                <p>This is the content area for the modal component. It can contain forms, text, or any other elements needed for a specific interaction.</p>
            </Modal>
        </div>
    );
};

export default DesignSystemView;
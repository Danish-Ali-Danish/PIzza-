import React from 'react';
import { 
    DashboardIcon, PizzaIcon, TruckIcon, OfferIcon, StarIcon, UsersIcon, SettingsIcon,
    MapIcon, ReportsIcon, GalleryIcon, InventoryIcon, RolesIcon, DollarSignIcon, UserCogIcon
} from './icons/IconCollection';

export type View = 
  | 'dashboard'
  | 'menu'
  | 'orders'
  | 'categories'
  | 'offers'
  | 'gallery'
  | 'users'
  | 'roles'
  | 'customRoles'
  | 'reviews'
  | 'employees'
  | 'inventory'
  | 'reports'
  | 'liveMap'
  | 'settings'
  | 'finance'
  | 'designSystem';

interface SidebarProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
    { id: 'orders', label: 'Orders', icon: TruckIcon },
    { id: 'menu', label: 'Menu', icon: PizzaIcon },
    { id: 'categories', label: 'Categories', icon: PizzaIcon },
    { id: 'inventory', label: 'Inventory', icon: InventoryIcon },
    { id: 'liveMap', label: 'Live Map', icon: MapIcon },
    { id: 'reports', label: 'Reports', icon: ReportsIcon },
    { type: 'divider', label: 'Management' },
    { id: 'reviews', label: 'Reviews', icon: StarIcon },
    { id: 'offers', label: 'Offers', icon: OfferIcon },
    { id: 'gallery', label: 'Image Gallery', icon: GalleryIcon },
    { id: 'employees', label: 'Employees', icon: UsersIcon },
    { type: 'divider', label: 'Finance' },
    { id: 'finance', label: 'Finance', icon: DollarSignIcon },
    { type: 'divider', label: 'Admin' },
    { id: 'users', label: 'Users', icon: UsersIcon },
    { id: 'roles', label: 'Base Roles', icon: RolesIcon },
    { id: 'customRoles', label: 'Custom Roles', icon: RolesIcon },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'designSystem', label: 'Design System', icon: UserCogIcon },
];


const NavItem: React.FC<{
  item: { id: View; label: string; icon: React.ElementType };
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => {
  const Icon = item.icon;
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
        isActive 
          ? 'bg-gradient-to-r from-brand-orange to-brand-red text-white shadow-md' 
          : 'text-brand-text-secondary hover:bg-brand-orange/10 hover:text-brand-orange'
      }`}
    >
      <Icon className="h-5 w-5" />
      <span className="font-semibold text-sm">{item.label}</span>
    </button>
  );
};

const Divider: React.FC<{ label: string }> = ({ label }) => (
    <div className="px-4 pt-4 pb-2">
        <span className="text-xs font-bold text-brand-text-secondary-light dark:text-brand-text-secondary uppercase tracking-wider">{label}</span>
    </div>
);


const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-brand-light-secondary dark:bg-brand-dark-secondary flex flex-col border-r border-gray-200 dark:border-gray-800">
      <div className="h-20 flex items-center justify-center border-b border-gray-200 dark:border-gray-800 flex-shrink-0">
        <h1 className="text-2xl font-bold font-montserrat tracking-tighter">
            Fire<span className="text-brand-orange">Slice</span>
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item, index) => {
            if(item.type === 'divider') {
                return <Divider key={index} label={item.label} />
            }
            const navItem = item as { id: View; label: string; icon: React.ElementType };
            return (
                <NavItem 
                    key={navItem.id}
                    item={navItem} 
                    isActive={activeView === navItem.id}
                    onClick={() => setActiveView(navItem.id)} 
                />
            )
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
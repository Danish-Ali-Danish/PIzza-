import React, { useState } from 'react';
import type { InventoryItem, InventoryCategory, InventoryStatus, InventoryUnit } from '../../types';
import { mockInventory } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { useSearch } from '../../contexts/SearchContext';

const InventoryStatusBadge: React.FC<{ status: InventoryStatus }> = ({ status }) => {
  const statusStyles = {
    'In Stock': 'bg-green-500/20 text-green-500 dark:text-green-400',
    'Low Stock': 'bg-yellow-500/20 text-yellow-500 dark:text-yellow-400',
    'Out of Stock': 'bg-red-500/20 text-red-500 dark:text-red-400',
  };
  return (
    <span className={`px-2 py-1 text-xs rounded-full font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

const InventoryForm: React.FC<{
  formData: Partial<InventoryItem>;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}> = ({ formData, onFormChange }) => (
    <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Item Name</label>
                <input type="text" name="name" value={formData.name || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Category</label>
                <select name="category" value={formData.category || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>Produce</option>
                    <option>Dairy</option>
                    <option>Meat</option>
                    <option>Dry Goods</option>
                    <option>Beverages</option>
                </select>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Stock Quantity</label>
                <input type="number" name="stock" value={formData.stock || 0} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Unit</label>
                 <select name="unit" value={formData.unit || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>kg</option>
                    <option>lbs</option>
                    <option>liters</option>
                    <option>gallons</option>
                    <option>units</option>
                    <option>packs</option>
                </select>
            </div>
        </div>
    </form>
);

const InventoryView: React.FC = () => {
    const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [formData, setFormData] = useState<Partial<InventoryItem>>({});
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageInventory');
    const { searchQuery } = useSearch();
    
    const [categoryFilter, setCategoryFilter] = useState<InventoryCategory | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<InventoryStatus | 'All'>('All');

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'stock' ? parseInt(value) : value }));
    };
    
    const getStatus = (stock: number): InventoryStatus => {
        if (stock === 0) return 'Out of Stock';
        if (stock <= 10) return 'Low Stock';
        return 'In Stock';
    };

    const handleAddItem = () => {
        setEditingItem(null);
        setFormData({ name: '', category: 'Produce', stock: 0, unit: 'kg' });
        setModalOpen(true);
    };

    const handleEditItem = (item: InventoryItem) => {
        setEditingItem(item);
        setFormData(item);
        setModalOpen(true);
    };
    
    const handleDeleteItem = (id: number) => {
        setInventory(current => current.filter(item => item.id !== id));
        toast.show('🗑️ Item removed from inventory.');
    };

    const handleSave = () => {
        if (!formData.name) {
            toast.show('Item name is required.', 'error');
            return;
        }

        const itemWithStatus = { ...formData, status: getStatus(formData.stock ?? 0) };

        if (editingItem) {
            setInventory(current => current.map(item =>
                item.id === editingItem.id ? { ...item, ...itemWithStatus } as InventoryItem : item
            ));
        } else {
            const newItem: InventoryItem = {
                id: Date.now(),
                name: formData.name!,
                category: formData.category || 'Produce',
                stock: formData.stock || 0,
                unit: formData.unit || 'units',
                status: getStatus(formData.stock || 0),
            };
            setInventory(current => [newItem, ...current]);
        }
        setModalOpen(false);
        toast.show(`📦 Item ${editingItem ? 'updated' : 'added'} successfully!`);
    };

    const filteredInventory = inventory.filter(item => {
        const searchMatch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        const categoryMatch = categoryFilter === 'All' || item.category === categoryFilter;
        const statusMatch = statusFilter === 'All' || item.status === statusFilter;
        return searchMatch && categoryMatch && statusMatch;
    });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-montserrat">Inventory Management</h1>
        <Button onClick={handleAddItem} disabled={!canManage} title={!canManage ? "You don't have permission to add items" : ""}>
          Add New Item
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 p-4 bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center">
            <label className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mr-2">Category:</label>
            <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value as any)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                <option value="All">All</option>
                <option>Produce</option><option>Dairy</option><option>Meat</option><option>Dry Goods</option><option>Beverages</option>
            </select>
        </div>
        <div className="flex items-center">
            <label className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mr-2">Status:</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                <option value="All">All</option>
                <option>In Stock</option><option>Low Stock</option><option>Out of Stock</option>
            </select>
        </div>
      </div>
      
      <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
            <tr>
              <th className="p-4 font-semibold">Item Name</th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold">Stock</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.length > 0 ? filteredInventory.map(item => (
              <tr key={item.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{item.category}</td>
                <td className="p-4">{item.stock} {item.unit}</td>
                <td className="p-4"><InventoryStatusBadge status={item.status} /></td>
                <td className="p-4">
                    <div className="flex space-x-2">
                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditItem(item)} disabled={!canManage}>Edit</Button>
                        <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => handleDeleteItem(item.id)} disabled={!canManage}>Delete</Button>
                    </div>
                </td>
              </tr>
            )) : (
                <tr>
                    <td colSpan={5} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                        No inventory items found.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

       <Modal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)}
        title={editingItem ? 'Edit Inventory Item' : 'Add New Item'}
        footer={
            <div className="space-x-2">
                <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
            </div>
        }
       >
        <InventoryForm formData={formData} onFormChange={handleFormChange} />
       </Modal>
    </div>
  );
};

export default InventoryView;
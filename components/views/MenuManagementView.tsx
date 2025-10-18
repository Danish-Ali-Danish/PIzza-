import React, { useState } from 'react';
import type { Pizza, GalleryImage } from '../../types';
import { mockPizzas } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { useSearch } from '../../contexts/SearchContext';
import ImageGalleryView from './ImageGalleryView';

const GallerySelectorModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSelect: (image: GalleryImage) => void;
}> = ({ isOpen, onClose, onSelect }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Select an Image from Gallery">
            <div className="h-[60vh]">
               <ImageGalleryView isSelectMode onSelect={onSelect} />
            </div>
        </Modal>
    );
};


const PizzaForm: React.FC<{pizza?: Pizza | null}> = ({ pizza }) => {
    const [imageUrl, setImageUrl] = useState(pizza?.imageUrl || '');
    const [isGalleryOpen, setGalleryOpen] = useState(false);

    const handleImageSelect = (image: GalleryImage) => {
        setImageUrl(image.url);
        setGalleryOpen(false);
    };

    return (
        <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Pizza Name</label>
                    <input type="text" defaultValue={pizza?.name} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Category</label>
                    <select defaultValue={pizza?.category} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                        <option>Spicy</option>
                        <option>Vegetarian</option>
                        <option>Meat Lovers</option>
                    </select>
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Description</label>
                <textarea defaultValue={pizza?.description} rows={3} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"></textarea>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Price</label>
                    <input type="number" step="0.01" defaultValue={pizza?.price} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Status</label>
                     <select defaultValue={pizza?.status} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Image</label>
                <div className="mt-1 flex items-center space-x-4">
                    {imageUrl && <img src={imageUrl} alt="Pizza preview" className="w-20 h-20 rounded-md object-cover" />}
                    <div className="space-x-2">
                        <Button type="button" variant="secondary">Upload New</Button>
                        <Button type="button" variant="secondary" onClick={() => setGalleryOpen(true)}>Choose from Gallery</Button>
                    </div>
                </div>
            </div>
            <GallerySelectorModal isOpen={isGalleryOpen} onClose={() => setGalleryOpen(false)} onSelect={handleImageSelect} />
        </form>
    );
};


const MenuManagementView: React.FC = () => {
    const [pizzas, setPizzas] = useState<Pizza[]>(mockPizzas);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingPizza, setEditingPizza] = useState<Pizza | null>(null);
    const { hasPermission } = useAuth();
    const { searchQuery } = useSearch();

    const canManage = hasPermission('manageMenu');

    const filteredPizzas = pizzas.filter(pizza => 
        pizza.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pizza.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddPizza = () => {
        setEditingPizza(null);
        setModalOpen(true);
    };

    const handleEditPizza = (pizza: Pizza) => {
        setEditingPizza(pizza);
        setModalOpen(true);
    };
    
    const handleSave = () => {
        setModalOpen(false);
        toast.show(`🍕 Pizza ${editingPizza ? 'updated' : 'added'} successfully!`);
    };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-montserrat">Menu Management</h1>
        <Button onClick={handleAddPizza} disabled={!canManage} title={!canManage ? "You don't have permission to add pizzas" : ""}>
          Add New Pizza
        </Button>
      </div>
      
      <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
            <tr>
              <th className="p-4 font-semibold">Image</th>
              <th className="p-4 font-semibold">Pizza Name</th>
              <th className="p-4 font-semibold">Category</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPizzas.length > 0 ? filteredPizzas.map(pizza => (
              <tr key={pizza.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                <td className="p-4"><img src={pizza.imageUrl} alt={pizza.name} className="h-12 w-12 rounded-md object-cover"/></td>
                <td className="p-4 font-medium">{pizza.name}</td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{pizza.category}</td>
                <td className="p-4">${pizza.price.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 text-xs rounded-full ${pizza.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {pizza.status}
                  </span>
                </td>
                <td className="p-4">
                    <div className="flex space-x-2">
                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditPizza(pizza)} disabled={!canManage} title={!canManage ? "You don't have permission to edit pizzas" : ""}>Edit</Button>
                        <Button variant="danger" className="px-3 py-1 text-xs" disabled={!canManage} title={!canManage ? "You don't have permission to delete pizzas" : ""}>Delete</Button>
                    </div>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={6} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                    No pizzas found for "{searchQuery}".
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

       <Modal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)}
        title={editingPizza ? 'Edit Pizza' : 'Add New Pizza'}
        footer={
            <div className="space-x-2">
                <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
            </div>
        }
       >
        <PizzaForm pizza={editingPizza} />
       </Modal>
    </div>
  );
};

export default MenuManagementView;
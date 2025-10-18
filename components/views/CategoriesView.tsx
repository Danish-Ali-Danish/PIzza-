import React, { useState } from 'react';
import type { Category } from '../../types';
import { mockCategories } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { toast } from '../ui/Toast';
import { useAuth } from '../../contexts/AuthContext';
import { useSearch } from '../../contexts/SearchContext';

const CategoryForm: React.FC<{category?: Category | null}> = ({ category }) => (
    <form className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Category Name</label>
            <input type="text" defaultValue={category?.name} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Description</label>
            <textarea defaultValue={category?.description} rows={3} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"></textarea>
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Status</label>
             <select defaultValue={category?.status} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                <option>Active</option>
                <option>Inactive</option>
            </select>
        </div>
    </form>
);

const CategoriesView: React.FC = () => {
    const [categories, setCategories] = useState<Category[]>(mockCategories);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageCategories');
    const { searchQuery } = useSearch();

    const filteredCategories = categories.filter(category =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleAddCategory = () => {
        setEditingCategory(null);
        setModalOpen(true);
    };

    const handleEditCategory = (category: Category) => {
        setEditingCategory(category);
        setModalOpen(true);
    };
    
    const handleSave = () => {
        setModalOpen(false);
        toast.show(`🍕 Category ${editingCategory ? 'updated' : 'added'} successfully!`);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Categories Management</h1>
                <Button onClick={handleAddCategory} disabled={!canManage} title={!canManage ? "You don't have permission to add categories" : ""}>
                    Add New Category
                </Button>
            </div>
      
            <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
                        <tr>
                            <th className="p-4 font-semibold">Category Name</th>
                            <th className="p-4 font-semibold">Description</th>
                            <th className="p-4 font-semibold">Pizza Count</th>
                            <th className="p-4 font-semibold">Status</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCategories.length > 0 ? filteredCategories.map(category => (
                            <tr key={category.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                                <td className="p-4 font-medium">{category.name}</td>
                                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{category.description}</td>
                                <td className="p-4">{category.pizzaCount}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${category.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {category.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditCategory(category)} disabled={!canManage}>Edit</Button>
                                        <Button variant="danger" className="px-3 py-1 text-xs" disabled={!canManage}>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                        )) : (
                             <tr>
                                <td colSpan={5} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                                    No categories found for "{searchQuery}".
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setModalOpen(false)}
                title={editingCategory ? 'Edit Category' : 'Add New Category'}
                footer={
                    <div className="space-x-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </div>
                }
            >
                <CategoryForm category={editingCategory} />
            </Modal>
        </div>
    );
};

export default CategoriesView;
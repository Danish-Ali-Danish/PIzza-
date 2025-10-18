import React, { useState } from 'react';
import type { User, Role } from '../../types';
import { mockUsers } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { useSearch } from '../../contexts/SearchContext';

const UserForm: React.FC<{
  formData: Partial<User>;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  availableRoles: Role[];
  isEditingSelf: boolean;
}> = ({ formData, onFormChange, availableRoles, isEditingSelf }) => (
    <form className="space-y-4">
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Full Name</label>
            <input type="text" name="name" value={formData.name || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Email</label>
            <input type="email" name="email" value={formData.email || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
        </div>
        <div>
            <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Role</label>
            <select name="role" value={formData.role || ''} onChange={onFormChange} disabled={isEditingSelf} title={isEditingSelf ? "You cannot change your own role." : ""} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 disabled:opacity-50">
                {availableRoles.map(role => (
                    <option key={role.id} value={role.name}>{role.name}</option>
                ))}
            </select>
        </div>
    </form>
);


const UsersView: React.FC = () => {
    const [users, setUsers] = useState<User[]>(mockUsers);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [formData, setFormData] = useState<Partial<User>>({});
    const { hasPermission, currentUser, roles } = useAuth();
    const canManage = hasPermission('manageUsers');
    const { searchQuery } = useSearch();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddUser = () => {
        setEditingUser(null);
        setFormData({ name: '', email: '', role: 'Staff', avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}` });
        setModalOpen(true);
    };

    const handleEditUser = (user: User) => {
        setEditingUser(user);
        setFormData(user);
        setModalOpen(true);
    };
    
    const handleDeleteUser = (id: number) => {
        setUsers(current => current.filter(user => user.id !== id));
        toast.show('👤 User deleted successfully.');
    };

    const handleSave = () => {
        if (!formData.name || !formData.email) {
            toast.show('Name and email are required.', 'error');
            return;
        }

        if (editingUser) {
            setUsers(current => current.map(user =>
                user.id === editingUser.id ? { ...user, ...formData } as User : user
            ));
        } else {
            const newUser: User = {
                id: Date.now(),
                name: formData.name!,
                email: formData.email!,
                role: formData.role || 'Staff',
                avatarUrl: formData.avatarUrl!,
            };
            setUsers(current => [newUser, ...current]);
        }
        setModalOpen(false);
        toast.show(`👤 User ${editingUser ? 'updated' : 'added'} successfully!`);
    };
    
    // Admins cannot delete or change their own role
    const isEditingSelf = editingUser?.id === currentUser?.id;
    const isDeletingSelf = (id: number) => id === currentUser?.id;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">User Management</h1>
                <Button onClick={handleAddUser} disabled={!canManage} title={!canManage ? "You don't have permission to add users" : ""}>
                    Add New User
                </Button>
            </div>
      
            <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
                        <tr>
                            <th className="p-4 font-semibold">User</th>
                            <th className="p-4 font-semibold">Email</th>
                            <th className="p-4 font-semibold">Role</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                                <td className="p-4">
                                    <div className="flex items-center">
                                        <img src={user.avatarUrl} alt={user.name} className="h-10 w-10 rounded-full mr-3"/>
                                        <span className="font-medium">{user.name}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{user.email}</td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 text-xs rounded-full ${user.role === 'Admin' ? 'bg-brand-orange/20 text-brand-orange' : 'bg-blue-500/20 text-blue-400'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditUser(user)} disabled={!canManage}>Edit</Button>
                                        <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => handleDeleteUser(user.id)} disabled={!canManage || isDeletingSelf(user.id)} title={isDeletingSelf(user.id) ? "You cannot delete your own account." : ""}>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal 
                isOpen={isModalOpen} 
                onClose={() => setModalOpen(false)}
                title={editingUser ? 'Edit User' : 'Add New User'}
                footer={
                    <div className="space-x-2">
                        <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSave}>Save Changes</Button>
                    </div>
                }
            >
                <UserForm 
                    formData={formData} 
                    onFormChange={handleFormChange} 
                    availableRoles={roles}
                    isEditingSelf={isEditingSelf}
                />
            </Modal>
        </div>
    );
};

export default UsersView;
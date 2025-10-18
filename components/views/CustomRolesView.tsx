import React, { useState } from 'react';
import type { Role, Permission } from '../../types';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { allPermissions as allPermissionsList } from '../../constants';

const staffPermissions = allPermissionsList.filter(p => p.isStaff);

const RoleForm: React.FC<{
    role?: Partial<Role>;
    onSave: (role: Partial<Role>) => void;
    onClose: () => void;
}> = ({ role, onSave, onClose }) => {
    const [name, setName] = useState(role?.name || '');
    const [selectedPermissions, setSelectedPermissions] = useState<Permission[]>(role?.permissions || []);

    const handlePermissionToggle = (permission: Permission) => {
        setSelectedPermissions(prev =>
            prev.includes(permission)
                ? prev.filter(p => p !== permission)
                : [...prev, permission]
        );
    };

    const handleSaveClick = () => {
        if (!name) {
            toast.show("Role name is required.", "error");
            return;
        }
        onSave({ ...role, name, permissions: selectedPermissions });
    };

    return (
        <Modal
            isOpen={true}
            onClose={onClose}
            title={role?.id ? 'Edit Custom Role' : 'Add New Custom Role'}
            footer={
                <div className="space-x-2">
                    <Button variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSaveClick}>Save Role</Button>
                </div>
            }
        >
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Role Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mb-2">Permissions</label>
                    <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-2 border rounded-md p-2 bg-gray-50 dark:bg-brand-surface border-gray-200 dark:border-gray-700">
                        {staffPermissions.map(p => (
                            <label key={p.id} className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-brand-dark-secondary/50 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selectedPermissions.includes(p.id)}
                                    onChange={() => handlePermissionToggle(p.id)}
                                    className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange/50"
                                />
                                <span className="text-sm">{p.label}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </Modal>
    );
};


const CustomRolesView: React.FC = () => {
    const { roles, setRoles, hasPermission } = useAuth();
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingRole, setEditingRole] = useState<Role | null>(null);
    const canManage = hasPermission('manageCustomRoles');

    const customRoles = roles.filter(r => !r.isSystem);

    const handleAddRole = () => {
        setEditingRole(null);
        setModalOpen(true);
    };

    const handleEditRole = (role: Role) => {
        setEditingRole(role);
        setModalOpen(true);
    };

    const handleDeleteRole = (id: number) => {
        // Here you might want to check if any user has this role before deleting
        setRoles(current => current.filter(r => r.id !== id));
        toast.show('✨ Custom role deleted.');
    };

    const handleSaveRole = (roleData: Partial<Role>) => {
        if (roleData.id) { // Editing existing role
            setRoles(current => current.map(r => r.id === roleData.id ? { ...r, ...roleData } as Role : r));
        } else { // Adding new role
            const newRole: Role = {
                id: Date.now(),
                name: roleData.name!,
                permissions: roleData.permissions!,
                isSystem: false,
            };
            setRoles(current => [...current, newRole]);
        }
        setModalOpen(false);
        toast.show(`✨ Role "${roleData.name}" ${roleData.id ? 'updated' : 'created'} successfully!`);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Custom Roles Management</h1>
                <Button onClick={handleAddRole} disabled={!canManage} title={!canManage ? "You don't have permission to add roles" : ""}>
                    Add New Role
                </Button>
            </div>
            
            <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">
                Create and manage specialized staff roles with granular permissions. These roles can then be assigned to users in the User Management view.
            </p>
            
            <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
                        <tr>
                            <th className="p-4 font-semibold">Role Name</th>
                            <th className="p-4 font-semibold">Permissions Count</th>
                            <th className="p-4 font-semibold">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customRoles.map(role => (
                            <tr key={role.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                                <td className="p-4 font-medium">{role.name}</td>
                                <td className="p-4">{role.permissions.length}</td>
                                <td className="p-4">
                                    <div className="flex space-x-2">
                                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditRole(role)} disabled={!canManage}>Edit</Button>
                                        <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => handleDeleteRole(role.id)} disabled={!canManage}>Delete</Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                         {customRoles.length === 0 && (
                            <tr>
                                <td colSpan={3} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                                    No custom roles have been created yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <RoleForm
                    role={editingRole || {}}
                    onSave={handleSaveRole}
                    onClose={() => setModalOpen(false)}
                />
            )}
        </div>
    );
};

export default CustomRolesView;
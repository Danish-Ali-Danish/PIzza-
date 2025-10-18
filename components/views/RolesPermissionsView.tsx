import React from 'react';
import type { Permission, Role } from '../../types';
import Card from '../ui/Card';
import Button from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { mockRoles, allPermissions as allPermissionsList } from '../../constants';

const allPermissions = allPermissionsList;

const PermissionCheckbox: React.FC<{
    permission: Permission;
    label: string;
    isChecked: boolean;
    onChange: (permission: Permission, checked: boolean) => void;
    disabled: boolean;
}> = ({ permission, label, isChecked, onChange, disabled }) => (
    <label className={`flex items-center space-x-3 p-3 rounded-md transition-colors ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer hover:bg-gray-100 dark:hover:bg-brand-surface'}`}>
        <input
            type="checkbox"
            checked={isChecked}
            onChange={(e) => onChange(permission, e.target.checked)}
            disabled={disabled}
            className="h-4 w-4 rounded border-gray-300 text-brand-orange focus:ring-brand-orange/50"
        />
        <span className="text-sm">{label}</span>
    </label>
);

const RolesPermissionsView: React.FC = () => {
    const { roles, setRoles, hasPermission } = useAuth();
    const canManage = hasPermission('manageRoles');

    const handlePermissionChange = (roleName: Role['name'], permission: Permission, isChecked: boolean) => {
        setRoles(currentRoles =>
            currentRoles.map(role => {
                if (role.name === roleName) {
                    const newPermissions = isChecked
                        ? [...role.permissions, permission]
                        : role.permissions.filter(p => p !== permission);
                    return { ...role, permissions: newPermissions };
                }
                return role;
            })
        );
    };
    
    const handleSaveChanges = () => {
        toast.show('🛡️ Base role permissions updated successfully!');
    };
    
    const handleReset = () => {
        setRoles(currentRoles => {
            const defaultStaffRole = mockRoles.find(r => r.name === 'Staff');
            if (!defaultStaffRole) return currentRoles;
            return currentRoles.map(r => r.name === 'Staff' ? defaultStaffRole : r);
        });
        toast.show('🔄 Permissions have been reset to default.');
    }
    
    const adminRole = roles.find(r => r.name === 'Admin');
    const staffRole = roles.find(r => r.name === 'Staff');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Base Role Permissions</h1>
                <div className="space-x-2">
                    <Button variant="secondary" onClick={handleReset} disabled={!canManage}>Reset to Default</Button>
                    <Button onClick={handleSaveChanges} disabled={!canManage} title={!canManage ? "You don't have permission to change roles" : ""}>Save Changes</Button>
                </div>
            </div>

             <p className="text-brand-text-secondary-light dark:text-brand-text-secondary">
                This page defines the permissions for the default system roles. The 'Admin' role is fixed. You can modify the permissions for the base 'Staff' role below. 
                To create new roles with specific permissions (e.g., "Cashier", "Manager"), please visit the <b className="text-brand-text-light dark:text-brand-text">Custom Roles</b> page.
            </p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {adminRole && (
                    <Card key={adminRole.name}>
                        <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
                            {adminRole.name} Role
                        </h2>
                        <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                            {allPermissions.map(p => (
                                <PermissionCheckbox
                                    key={p.id}
                                    permission={p.id}
                                    label={p.label}
                                    isChecked={true}
                                    onChange={() => {}}
                                    disabled={true}
                                />
                            ))}
                        </div>
                        <p className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary mt-4 italic">Admin role always has all permissions.</p>
                    </Card>
                )}
                {staffRole && (
                    <Card key={staffRole.name}>
                        <h2 className="text-xl font-montserrat border-b border-gray-200 dark:border-gray-700 pb-4 mb-4">
                            {staffRole.name} Role
                        </h2>
                        <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                            {allPermissions.map(p => (
                                <PermissionCheckbox
                                    key={p.id}
                                    permission={p.id}
                                    label={p.label}
                                    isChecked={staffRole.permissions.includes(p.id)}
                                    onChange={(permission, isChecked) => handlePermissionChange(staffRole.name, permission, isChecked)}
                                    disabled={!canManage}
                                />
                            ))}
                        </div>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default RolesPermissionsView;
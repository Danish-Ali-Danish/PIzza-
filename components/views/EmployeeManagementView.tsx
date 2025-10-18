import React, { useState } from 'react';
import type { Employee, EmployeeRole, EmployeeStatus } from '../../types';
import { mockEmployees } from '../../constants';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useAuth } from '../../contexts/AuthContext';
import { toast } from '../ui/Toast';
import { useSearch } from '../../contexts/SearchContext';

const EmployeeStatusBadge: React.FC<{ status: EmployeeStatus }> = ({ status }) => {
  const statusStyles = {
    'Active': 'bg-green-500/20 text-green-500 dark:text-green-400',
    'On Leave': 'bg-blue-500/20 text-blue-500 dark:text-blue-400',
    'Terminated': 'bg-red-500/20 text-red-500 dark:text-red-400',
  };
  return (
    <span className={`px-2 py-1 text-xs rounded-full font-medium ${statusStyles[status]}`}>
      {status}
    </span>
  );
};

const EmployeeForm: React.FC<{
  formData: Partial<Employee>;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}> = ({ formData, onFormChange }) => (
    <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Full Name</label>
                <input type="text" name="name" value={formData.name || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
            </div>
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Role</label>
                <select name="role" value={formData.role || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>Manager</option>
                    <option>Chef</option>
                    <option>Driver</option>
                    <option>Waiter</option>
                </select>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Shift</label>
                <select name="shift" value={formData.shift || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>Morning</option>
                    <option>Evening</option>
                    <option>Night</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary">Status</label>
                 <select name="status" value={formData.status || ''} onChange={onFormChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1 focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                    <option>Active</option>
                    <option>On Leave</option>
                    <option>Terminated</option>
                </select>
            </div>
        </div>
    </form>
);

const EmployeeManagementView: React.FC = () => {
    const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
    const [formData, setFormData] = useState<Partial<Employee>>({});
    const { hasPermission } = useAuth();
    const canManage = hasPermission('manageEmployees');
    const { searchQuery } = useSearch();
    
    const [roleFilter, setRoleFilter] = useState<EmployeeRole | 'All'>('All');
    const [statusFilter, setStatusFilter] = useState<EmployeeStatus | 'All'>('All');

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddEmployee = () => {
        setEditingEmployee(null);
        setFormData({ name: '', role: 'Chef', shift: 'Morning', status: 'Active' });
        setModalOpen(true);
    };

    const handleEditEmployee = (employee: Employee) => {
        setEditingEmployee(employee);
        setFormData(employee);
        setModalOpen(true);
    };

    const handleDeleteEmployee = (id: number) => {
        setEmployees(current => current.filter(emp => emp.id !== id));
        toast.show('🧑‍💼 Employee record deleted.');
    };

    const handleSave = () => {
        if (!formData.name) {
            toast.show('Employee name is required.', 'error');
            return;
        }

        if (editingEmployee) {
            setEmployees(current => current.map(emp =>
                emp.id === editingEmployee.id ? { ...emp, ...formData } as Employee : emp
            ));
        } else {
            const newEmployee: Employee = {
                id: Date.now(),
                name: formData.name!,
                role: formData.role || 'Chef',
                shift: formData.shift || 'Morning',
                status: formData.status || 'Active',
                hireDate: new Date().toISOString().split('T')[0],
                avatarUrl: `https://i.pravatar.cc/150?u=${Date.now()}`
            };
            setEmployees(current => [newEmployee, ...current]);
        }
        setModalOpen(false);
        toast.show(`🧑‍💼 Employee ${editingEmployee ? 'updated' : 'added'} successfully!`);
    };

    const filteredEmployees = employees.filter(emp => {
        const searchMatch = emp.name.toLowerCase().includes(searchQuery.toLowerCase());
        const roleMatch = roleFilter === 'All' || emp.role === roleFilter;
        const statusMatch = statusFilter === 'All' || emp.status === statusFilter;
        return searchMatch && roleMatch && statusMatch;
    });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-montserrat">Employee Management</h1>
        <Button onClick={handleAddEmployee} disabled={!canManage} title={!canManage ? "You don't have permission to add employees" : ""}>
          Add New Employee
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 p-4 bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800">
        <div className="flex items-center">
            <label className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mr-2">Role:</label>
            <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value as any)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                <option value="All">All Roles</option>
                <option>Manager</option><option>Chef</option><option>Driver</option><option>Waiter</option>
            </select>
        </div>
        <div className="flex items-center">
            <label className="text-sm font-medium text-brand-text-secondary-light dark:text-brand-text-secondary mr-2">Status:</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as any)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50">
                <option value="All">All Statuses</option>
                <option>Active</option><option>On Leave</option><option>Terminated</option>
            </select>
        </div>
      </div>
      
      <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
            <tr>
              <th className="p-4 font-semibold">Employee</th>
              <th className="p-4 font-semibold">Role</th>
              <th className="p-4 font-semibold">Shift</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Hire Date</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length > 0 ? filteredEmployees.map(emp => (
              <tr key={emp.id} className="border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-brand-surface/50">
                <td className="p-4">
                    <div className="flex items-center">
                        <img src={emp.avatarUrl} alt={emp.name} className="h-10 w-10 rounded-full mr-3"/>
                        <span className="font-medium">{emp.name}</span>
                    </div>
                </td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{emp.role}</td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{emp.shift}</td>
                <td className="p-4"><EmployeeStatusBadge status={emp.status} /></td>
                <td className="p-4 text-brand-text-secondary-light dark:text-brand-text-secondary">{emp.hireDate}</td>
                <td className="p-4">
                    <div className="flex space-x-2">
                        <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => handleEditEmployee(emp)} disabled={!canManage}>Edit</Button>
                        <Button variant="danger" className="px-3 py-1 text-xs" onClick={() => handleDeleteEmployee(emp.id)} disabled={!canManage}>Delete</Button>
                    </div>
                </td>
              </tr>
            )) : (
                 <tr>
                    <td colSpan={6} className="text-center p-8 text-brand-text-secondary-light dark:text-brand-text-secondary">
                        No employees found.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

       <Modal 
        isOpen={isModalOpen} 
        onClose={() => setModalOpen(false)}
        title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}
        footer={
            <div className="space-x-2">
                <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
                <Button onClick={handleSave}>Save Changes</Button>
            </div>
        }
       >
        <EmployeeForm formData={formData} onFormChange={handleFormChange} />
       </Modal>
    </div>
  );
};

export default EmployeeManagementView;
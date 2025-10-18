
import React, { useState, useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import type { Transaction, IncomeCategory, ExpenseCategory } from '../../types';
import { TransactionType, PaymentMethod } from '../../types';
import { mockTransactions, mockIncomeCategories, mockExpenseCategories } from '../../constants';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useSearch } from '../../contexts/SearchContext';
import { toast } from '../ui/Toast';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
// FIX: Import XIcon to be used in the CategoryManagerCard component.
import { TrashIcon, XIcon } from '../icons/IconCollection';

// Helper to format currency
const formatCurrency = (value: number) => `$${value.toFixed(2)}`;

// Sub-components for Finance View
const StatCard: React.FC<{ title: string; value: string; subtext?: string; }> = ({ title, value, subtext }) => (
    <Card>
        <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary font-medium">{title}</p>
        <p className="text-3xl font-montserrat mt-2">{value}</p>
        {subtext && <p className="text-xs text-brand-text-secondary-light dark:text-brand-text-secondary mt-1">{subtext}</p>}
    </Card>
);

const TransactionFormModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSave: (transaction: Omit<Transaction, 'id' | 'isSale'>) => void;
    transaction: Partial<Transaction> | null;
    incomeCategories: IncomeCategory[];
    expenseCategories: ExpenseCategory[];
}> = ({ isOpen, onClose, onSave, transaction, incomeCategories, expenseCategories }) => {
    const [formData, setFormData] = useState<Partial<Transaction>>({});
    const isExpense = formData.type === TransactionType.Expense;
    // FIX: PaymentMethod is a type, not an enum. Create an array of its possible values to iterate over.
    const paymentMethods: PaymentMethod[] = ['Credit Card', 'Bank Transfer', 'Cash'];


    React.useEffect(() => {
        setFormData(transaction || {});
    }, [transaction]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'amount' ? parseFloat(value) : value }));
    };

    const handleSave = () => {
        if (!formData.description || !formData.category || !formData.amount || !formData.date || !formData.type) {
            toast.show('Please fill all required fields.', 'error');
            return;
        }
        onSave(formData as Omit<Transaction, 'id' | 'isSale'>);
    };

    const categories = isExpense ? expenseCategories : incomeCategories;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={transaction?.id ? 'Edit Transaction' : `Add New ${formData.type}`}
            footer={<><Button variant="secondary" onClick={onClose}>Cancel</Button><Button onClick={handleSave}>Save</Button></>}
        >
            <form className="space-y-4">
                <div>
                    <label>Description</label>
                    <input name="description" value={formData.description || ''} onChange={handleChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label>Category</label>
                        <select name="category" value={formData.category || ''} onChange={handleChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1">
                            <option value="">Select a category</option>
                            {categories.map(cat => <option key={cat.id} value={cat.name}>{cat.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label>Amount</label>
                        <input type="number" name="amount" value={formData.amount || ''} onChange={handleChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label>Date</label>
                        <input type="date" name="date" value={formData.date || ''} onChange={handleChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1" />
                    </div>
                    {isExpense && (
                        <div>
                            <label>Payment Method</label>
                            <select name="paymentMethod" value={formData.paymentMethod || ''} onChange={handleChange} className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 mt-1">
                                {paymentMethods.map(method => <option key={method} value={method}>{method}</option>)}
                            </select>
                        </div>
                    )}
                </div>
            </form>
        </Modal>
    );
};

const CategoryManagerCard: React.FC<{
    title: string;
    categories: (IncomeCategory | ExpenseCategory)[];
    onAdd: (name: string) => void;
    onDelete: (id: number) => void;
    canManage: boolean;
}> = ({ title, categories, onAdd, onDelete, canManage }) => {
    const [newCategoryName, setNewCategoryName] = useState('');

    const handleAdd = () => {
        if (!newCategoryName.trim()) return;
        onAdd(newCategoryName.trim());
        setNewCategoryName('');
    };

    return (
        <Card>
            <h3 className="font-montserrat mb-4">{title}</h3>
            {canManage && (
                <div className="flex gap-2 mb-4">
                    <input
                        value={newCategoryName}
                        onChange={(e) => setNewCategoryName(e.target.value)}
                        placeholder="New category name..."
                        className="w-full bg-gray-50 dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm"
                    />
                    <Button onClick={handleAdd} className="flex-shrink-0">Add</Button>
                </div>
            )}
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                {categories.map(cat => (
                    <span key={cat.id} className="flex items-center bg-brand-orange/10 text-brand-orange text-xs font-medium px-2.5 py-1 rounded-full">
                        {cat.name}
                        {canManage && (
                            <button onClick={() => onDelete(cat.id)} className="ml-2 text-brand-red/70 hover:text-brand-red">
                                <XIcon className="w-3 h-3" />
                            </button>
                        )}
                    </span>
                ))}
            </div>
        </Card>
    );
};

const FinanceView: React.FC = () => {
    const { hasPermission } = useAuth();
    const { theme } = useTheme();
    const { searchQuery } = useSearch();

    const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
    const [incomeCategories, setIncomeCategories] = useState<IncomeCategory[]>(mockIncomeCategories);
    const [expenseCategories, setExpenseCategories] = useState<ExpenseCategory[]>(mockExpenseCategories);
    
    const [isModalOpen, setModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Partial<Transaction> | null>(null);

    const [typeFilter, setTypeFilter] = useState<'All' | TransactionType>('All');
    const [categoryFilter, setCategoryFilter] = useState<string>('All');
    const [dateFilter, setDateFilter] = useState({ start: '', end: '' });

    const canView = hasPermission('viewFinance');
    const canManageIncome = hasPermission('manageIncome');
    const canManageExpenses = hasPermission('manageExpenses');
    const canManageIncomeCat = hasPermission('manageIncomeCategories');
    const canManageExpenseCat = hasPermission('manageExpenseCategories');

    // Memoized calculations
    const { totalRevenue, totalExpenses, netProfit, profitMargin } = useMemo(() => {
        const totalRevenue = transactions
            .filter(t => t.type === TransactionType.Income)
            .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
            .filter(t => t.type === TransactionType.Expense)
            .reduce((sum, t) => sum + t.amount, 0);
        const netProfit = totalRevenue - totalExpenses;
        const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
        return { totalRevenue, totalExpenses, netProfit, profitMargin };
    }, [transactions]);
    
    // Chart data
    const expenseBreakdownData = useMemo(() => {
        const breakdown = new Map<string, number>();
        transactions
            .filter(t => t.type === TransactionType.Expense)
            .forEach(t => {
                breakdown.set(t.category, (breakdown.get(t.category) || 0) + t.amount);
            });
        return Array.from(breakdown, ([name, value]) => ({ name, value }));
    }, [transactions]);
    const COLORS = ['#FF6B35', '#D72638', '#EFB810', '#A0A0A0', '#4CAF50', '#2196F3'];
    const axisColor = theme === 'dark' ? '#A0A0A0' : '#6B7281';
    const tooltipStyle = { backgroundColor: theme === 'dark' ? '#1E1E1E' : '#FFFFFF', border: '1px solid #ccc' };

    // CRUD Handlers
    const handleAdd = (type: TransactionType) => {
        setEditingTransaction({ type, date: new Date().toISOString().split('T')[0] });
        setModalOpen(true);
    };

    const handleEdit = (transaction: Transaction) => {
        setEditingTransaction(transaction);
        setModalOpen(true);
    };

    const handleDelete = (id: number) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
        toast.show('Transaction deleted.');
    };

    const handleSaveTransaction = (data: Omit<Transaction, 'id' | 'isSale'>) => {
        if (editingTransaction?.id) {
            setTransactions(prev => prev.map(t => t.id === editingTransaction.id ? { ...t, ...data } : t));
            toast.show('Transaction updated successfully!');
        } else {
            const newTransaction: Transaction = { ...data, id: Date.now(), isSale: false };
            setTransactions(prev => [newTransaction, ...prev]);
            toast.show('Transaction added successfully!');
        }
        setModalOpen(false);
    };
    
    const handleAddCategory = (type: 'income' | 'expense', name: string) => {
        const setter = type === 'income' ? setIncomeCategories : setExpenseCategories;
        const check = type === 'income' ? incomeCategories : expenseCategories;
        if (check.some(c => c.name.toLowerCase() === name.toLowerCase())) {
            toast.show('Category already exists.', 'error');
            return;
        }
        setter(prev => [...prev, { id: Date.now(), name }]);
        toast.show(`${type.charAt(0).toUpperCase() + type.slice(1)} category added.`);
    };
    
    const handleDeleteCategory = (type: 'income' | 'expense', id: number) => {
        const setter = type === 'income' ? setIncomeCategories : setExpenseCategories;
        setter(prev => prev.filter(c => c.id !== id));
    };

    const filteredTransactions = transactions.filter(t => {
        const searchMatch = t.description.toLowerCase().includes(searchQuery.toLowerCase());
        const typeMatch = typeFilter === 'All' || t.type === typeFilter;
        const categoryMatch = categoryFilter === 'All' || t.category === categoryFilter;
        const dateMatch = (!dateFilter.start || t.date >= dateFilter.start) && (!dateFilter.end || t.date <= dateFilter.end);
        return searchMatch && typeMatch && categoryMatch && dateMatch;
    });

    if (!canView) return <Card><p>You do not have permission to view this page.</p></Card>;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-montserrat">Finance Dashboard</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value={formatCurrency(totalRevenue)} />
                <StatCard title="Total Expenses" value={formatCurrency(totalExpenses)} />
                <StatCard title="Net Profit" value={formatCurrency(netProfit)} />
                <StatCard title="Profit Margin" value={`${profitMargin.toFixed(2)}%`} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 <Card className="lg:col-span-2">
                    <h2 className="font-montserrat text-lg mb-4">Profit & Loss Overview</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        {/* Dummy data for chart */}
                        <LineChart data={[{name:'Jan', profit: 1200}, {name:'Feb', profit: 2100}]}>
                             <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" stroke={axisColor} />
                            <YAxis stroke={axisColor} />
                            <Tooltip contentStyle={tooltipStyle} />
                            <Legend />
                            <Line type="monotone" dataKey="profit" stroke="#82ca9d" />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
                <Card>
                    <h2 className="font-montserrat text-lg mb-4">Expense Breakdown</h2>
                     <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={expenseBreakdownData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5}>
                                {expenseBreakdownData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                             <Tooltip contentStyle={tooltipStyle} />
                             <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>
            </div>
            
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CategoryManagerCard title="Manage Income Categories" categories={incomeCategories} onAdd={(name) => handleAddCategory('income', name)} onDelete={(id) => handleDeleteCategory('income', id)} canManage={canManageIncomeCat} />
                <CategoryManagerCard title="Manage Expense Categories" categories={expenseCategories} onAdd={(name) => handleAddCategory('expense', name)} onDelete={(id) => handleDeleteCategory('expense', id)} canManage={canManageExpenseCat} />
            </div>

            <div>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <h2 className="text-xl font-montserrat">Transactions</h2>
                    <div className="flex gap-2">
                        {canManageIncome && <Button variant="secondary" onClick={() => handleAdd(TransactionType.Income)}>Add Income</Button>}
                        {canManageExpenses && <Button onClick={() => handleAdd(TransactionType.Expense)}>Add Expense</Button>}
                    </div>
                </div>
                {/* Filters */}
                <div className="flex flex-wrap items-center gap-4 p-4 bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 mb-4">
                     <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as any)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm">
                        <option value="All">All Types</option>
                        <option value={TransactionType.Income}>Income</option>
                        <option value={TransactionType.Expense}>Expense</option>
                    </select>
                     <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm">
                        <option value="All">All Categories</option>
                        {incomeCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        {expenseCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                    </select>
                    <input type="date" value={dateFilter.start} onChange={e => setDateFilter(p => ({...p, start: e.target.value}))} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm"/>
                    <input type="date" value={dateFilter.end} onChange={e => setDateFilter(p => ({...p, end: e.target.value}))} className="bg-brand-light-secondary dark:bg-brand-dark-secondary border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm"/>
                </div>

                <div className="bg-brand-surface-light dark:bg-brand-surface rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 dark:bg-brand-dark-secondary/50">
                            <tr>
                                <th className="p-4">Date</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Amount</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTransactions.map(t => (
                                <tr key={t.id} className="border-b border-gray-200 dark:border-gray-800">
                                    <td className="p-4">{t.date}</td>
                                    <td className="p-4">{t.description}</td>
                                    <td className="p-4">{t.category}</td>
                                    <td className={`p-4 font-semibold ${t.type === TransactionType.Income ? 'text-green-500' : 'text-red-500'}`}>
                                        {t.type === TransactionType.Expense ? '-' : ''}{formatCurrency(t.amount)}
                                    </td>
                                    <td className="p-4">
                                        {!t.isSale && ( (t.type === TransactionType.Income && canManageIncome) || (t.type === TransactionType.Expense && canManageExpenses)) &&
                                            <div className="flex gap-2">
                                                <Button variant="secondary" size="sm" className="px-2 py-1 text-xs" onClick={() => handleEdit(t)}>Edit</Button>
                                                <Button variant="danger" size="sm" className="px-2 py-1 text-xs" onClick={() => handleDelete(t.id)}>Delete</Button>
                                            </div>
                                        }
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && <TransactionFormModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} onSave={handleSaveTransaction} transaction={editingTransaction} incomeCategories={incomeCategories} expenseCategories={expenseCategories}/>}
        </div>
    );
};

export default FinanceView;
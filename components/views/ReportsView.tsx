
import React from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import Card from '../ui/Card';
import { useTheme } from '../../contexts/ThemeContext';

const revenueData = [
    { name: 'Jan', revenue: 4000 }, { name: 'Feb', revenue: 3000 }, { name: 'Mar', revenue: 5000 },
    { name: 'Apr', revenue: 4500 }, { name: 'May', revenue: 6000 }, { name: 'Jun', revenue: 5500 },
];

const pizzaSalesData = [
    { name: 'Inferno Blaze', sales: 400 }, { name: 'The Meateor', sales: 300 },
    { name: 'Margherita', sales: 250 }, { name: 'Veggie Volcano', sales: 200 }, { name: 'Tropic Thunder', sales: 150 },
];

const ordersByCityData = [
    { city: 'Flavor Town', orders: 120 }, { city: 'Culinary City', orders: 98 },
    { city: 'Gastro Village', orders: 75 }, { city: 'Spice District', orders: 50 },
];

const customerGrowthData = [
    { month: 'Jan', newCustomers: 50 }, { month: 'Feb', newCustomers: 65 }, { month: 'Mar', newCustomers: 80 },
    { month: 'Apr', newCustomers: 70 }, { month: 'May', newCustomers: 95 }, { month: 'Jun', newCustomers: 110 },
];

const COLORS = ['#FF6B35', '#D72638', '#EFB810', '#A0A0A0', '#4CAF50'];

const ReportsView: React.FC = () => {
    const { theme } = useTheme();
    const axisColor = theme === 'dark' ? '#A0A0A0' : '#6B7281';
    const gridColor = theme === 'dark' ? '#4a4a4a' : '#e5e7eb';
    const tooltipStyle = {
      backgroundColor: theme === 'dark' ? '#1E1E1E' : '#FFFFFF',
      border: `1px solid ${theme === 'dark' ? '#4a4a4a' : '#cccccc'}`
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-montserrat">Reports & Analytics</h1>
                <div className="flex items-center space-x-2">
                    <input type="date" className="bg-brand-surface-light dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                    <span className="text-gray-500">to</span>
                    <input type="date" className="bg-brand-surface-light dark:bg-brand-surface border border-gray-300 dark:border-gray-700 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/50" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <h2 className="font-montserrat text-lg mb-4">Total Revenue</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={revenueData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                            <XAxis dataKey="name" stroke={axisColor} />
                            <YAxis stroke={axisColor} />
                            <Tooltip contentStyle={tooltipStyle} cursor={{fill: 'rgba(255, 107, 53, 0.1)'}}/>
                            <Bar dataKey="revenue" fill="#FF6B35" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <h2 className="font-montserrat text-lg mb-4">Top 5 Pizzas by Sales</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={pizzaSalesData} dataKey="sales" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                {pizzaSalesData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                            </Pie>
                            <Tooltip contentStyle={tooltipStyle}/>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <h2 className="font-montserrat text-lg mb-4">Orders per City</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={ordersByCityData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                            <XAxis type="number" stroke={axisColor} />
                            <YAxis type="category" dataKey="city" stroke={axisColor} width={100} />
                            <Tooltip contentStyle={tooltipStyle} cursor={{fill: 'rgba(255, 107, 53, 0.1)'}}/>
                            <Bar dataKey="orders" fill="#D72638" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>

                <Card>
                    <h2 className="font-montserrat text-lg mb-4">Customer Growth</h2>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={customerGrowthData}>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                            <XAxis dataKey="month" stroke={axisColor} />
                            <YAxis stroke={axisColor} />
                            <Tooltip contentStyle={tooltipStyle}/>
                            <Legend />
                            <Line type="monotone" dataKey="newCustomers" stroke="#EFB810" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </Card>
            </div>
        </div>
    );
};

export default ReportsView;

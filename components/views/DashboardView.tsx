
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Card from '../ui/Card';
import { TruckIcon, PizzaIcon, OfferIcon } from '../icons/IconCollection';
import { useTheme } from '../../contexts/ThemeContext';

const orderData = [
  { name: 'Mon', orders: 40 },
  { name: 'Tue', orders: 30 },
  { name: 'Wed', orders: 50 },
  { name: 'Thu', orders: 45 },
  { name: 'Fri', orders: 60 },
  { name: 'Sat', orders: 80 },
  { name: 'Sun', orders: 75 },
];

const pizzaData = [
  { name: 'Inferno Blaze', value: 400 },
  { name: 'The Meateor', value: 300 },
  { name: 'Margherita', value: 300 },
  { name: 'Veggie Volcano', value: 200 },
];
const COLORS = ['#FF6B35', '#D72638', '#EFB810', '#A0A0A0'];

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; change?: string; changeType?: 'increase' | 'decrease' }> = ({ title, value, icon: Icon, change, changeType }) => (
    <Card className="flex items-start justify-between">
        <div>
            <p className="text-sm text-brand-text-secondary-light dark:text-brand-text-secondary font-medium">{title}</p>
            <p className="text-3xl font-montserrat mt-2">{value}</p>
            {change && (
                <p className={`text-xs mt-1 ${changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                    {change} vs last month
                </p>
            )}
        </div>
        <div className="bg-brand-orange/10 p-3 rounded-full">
            <Icon className="h-6 w-6 text-brand-orange" />
        </div>
    </Card>
);

const DashboardView: React.FC = () => {
  const { theme } = useTheme();
  const axisColor = theme === 'dark' ? '#A0A0A0' : '#6B7281';
  const gridColor = theme === 'dark' ? '#4a4a4a' : '#e5e7eb';
  const tooltipStyle = {
    backgroundColor: theme === 'dark' ? '#1E1E1E' : '#FFFFFF',
    border: `1px solid ${theme === 'dark' ? '#4a4a4a' : '#cccccc'}`
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-montserrat">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Orders" value="1,284" icon={TruckIcon} change="+12.5%" changeType="increase" />
        <StatCard title="Pending Orders" value="32" icon={TruckIcon} />
        <StatCard title="Today's Revenue" value="$4,590" icon={PizzaIcon} change="-2.1%" changeType="decrease" />
        <StatCard title="Active Offers" value="5" icon={OfferIcon} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
            <h2 className="font-montserrat text-lg mb-4">Order Trends (Last 7 Days)</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={orderData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                    <XAxis dataKey="name" stroke={axisColor} />
                    <YAxis stroke={axisColor} />
                    <Tooltip contentStyle={tooltipStyle}/>
                    <Legend />
                    <Line type="monotone" dataKey="orders" stroke="#FF6B35" strokeWidth={2} dot={{r: 4}} activeDot={{ r: 8, style: { filter: `drop-shadow(0 0 5px #FF6B35)`} }} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
        <Card>
            <h2 className="font-montserrat text-lg mb-4">Top Selling Pizzas</h2>
            <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                    <Pie data={pizzaData} cx="50%" cy="50%" labelLine={false} outerRadius={100} innerRadius={60} fill="#8884d8" dataKey="value">
                        {pizzaData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle}/>
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;

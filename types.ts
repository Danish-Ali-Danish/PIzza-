import { Dispatch, SetStateAction } from 'react';

// Core App Structure
export type View =
  | 'dashboard'
  | 'menu'
  | 'orders'
  | 'categories'
  | 'offers'
  | 'gallery'
  | 'users'
  | 'roles'
  | 'customRoles'
  | 'reviews'
  | 'employees'
  | 'inventory'
  | 'reports'
  | 'liveMap'
  | 'settings'
  | 'finance'
  | 'designSystem';

// Authentication & Permissions
export type Permission =
  | 'viewDashboard'
  | 'manageMenu'
  | 'viewOrders'
  | 'manageCategories'
  | 'manageOffers'
  | 'manageGallery'
  | 'manageUsers'
  | 'manageRoles'
  | 'manageCustomRoles'
  | 'manageReviews'
  | 'manageEmployees'
  | 'manageInventory'
  | 'viewReports'
  | 'viewLiveMap'
  | 'manageSettings'
  | 'viewFinance'
  | 'manageIncome'
  | 'manageExpenses'
  | 'manageIncomeCategories'
  | 'manageExpenseCategories';

export interface Role {
  id: number;
  name: string;
  permissions: Permission[];
  isSystem: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string; // Name of the role
  avatarUrl: string;
}

export interface AuthContextType {
  currentUser: User | null;
  setCurrentUser: Dispatch<SetStateAction<User | null>>;
  roles: Role[];
  setRoles: Dispatch<SetStateAction<Role[]>>;
  hasPermission: (permission: Permission) => boolean;
}


// Entities
export interface Pizza {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
  status: 'Active' | 'Inactive';
}

export interface Category {
  id: number;
  name: string;
  description: string;
  pizzaCount: number;
  status: 'Active' | 'Inactive';
}

export interface OrderItem {
    name: string;
    quantity: number;
    price: number;
    imageUrl: string;
}

export enum OrderStatus {
    Pending = 'Pending',
    Preparing = 'Preparing',
    Delivered = 'Delivered',
    Cancelled = 'Cancelled'
}

export interface ChatMessage {
    id: number;
    sender: 'Admin' | 'Driver';
    text: string;
    timestamp: string;
    avatarUrl: string;
}

export interface Order {
  id: string;
  customerName: string;
  totalAmount: number;
  status: OrderStatus;
  date: string;
  items: OrderItem[];
  address: string;
  driver?: {
    name: string;
    avatarUrl: string;
  };
  chatHistory?: ChatMessage[];
}

export interface Offer {
    id: number;
    title: string;
    description: string;
    discount: number; // Percentage
    startDate: string;
    endDate: string;
    status: 'Active' | 'Inactive';
    imageUrl: string;
}

export interface Review {
    id: number;
    customerName: string;
    avatarUrl: string;
    orderId: string;
    rating: number; // 1-5
    comment: string;
    date: string;
    status: 'Pending' | 'Responded';
}

export interface Rider {
  id: number;
  name: string;
  orderId: string;
  position: {
    lat: number;
    lng: number;
  };
}

export type InventoryCategory = 'Produce' | 'Dairy' | 'Meat' | 'Dry Goods' | 'Beverages';
export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';
export type InventoryUnit = 'kg' | 'lbs' | 'liters' | 'gallons' | 'units' | 'packs';

export interface InventoryItem {
    id: number;
    name: string;
    category: InventoryCategory;
    stock: number;
    unit: InventoryUnit;
    status: InventoryStatus;
}

export type EmployeeRole = 'Manager' | 'Chef' | 'Driver' | 'Waiter';
export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';

export interface Employee {
    id: number;
    name: string;
    role: EmployeeRole;
    shift: 'Morning' | 'Evening' | 'Night';
    status: EmployeeStatus;
    hireDate: string;
    avatarUrl: string;
}

export interface GalleryImage {
    id: number;
    name: string;
    url: string;
    folderId: number | null;
}

export interface GalleryFolder {
    id: number;
    name: string;
}

// Finance Section Types
export enum TransactionType {
  Income = 'Income',
  Expense = 'Expense',
}
export type PaymentMethod = 'Credit Card' | 'Bank Transfer' | 'Cash';

export interface IncomeCategory {
    id: number;
    name: string;
}

export interface ExpenseCategory {
    id: number;
    name: string;
}

export interface Transaction {
    id: number;
    date: string;
    description: string;
    category: string; // Matches category name
    type: TransactionType;
    amount: number;
    paymentMethod?: PaymentMethod;
    isSale: boolean; // To distinguish auto sales from manual entries
}

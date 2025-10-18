import {
  Pizza, Order, OrderStatus, User, Review, Offer, Category, Rider, InventoryItem, Employee, GalleryImage, GalleryFolder, Role, Permission,
  Transaction, TransactionType, IncomeCategory, ExpenseCategory
} from './types';

export const mockPizzas: Pizza[] = [
  { id: 1, name: 'Inferno Blaze', description: 'A fiery mix of spicy pepperoni, jalapeños, and habanero peppers on a chili-infused tomato base.', price: 15.99, category: 'Spicy', imageUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80', status: 'Active' },
  { id: 2, name: 'The Meateor', description: 'An all-out meat assault with pepperoni, sausage, bacon, ham, and ground beef. Not for the faint-hearted.', price: 17.99, category: 'Meat Lovers', imageUrl: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=435&q=80', status: 'Active' },
  { id: 3, name: 'Veggie Volcano', description: 'An eruption of flavor with bell peppers, olives, red onions, mushrooms, and spinach.', price: 14.99, category: 'Vegetarian', imageUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=481&q=80', status: 'Active' },
  { id: 4, name: 'Tropic Thunder', description: 'A controversial classic. Ham, pineapple, and a sprinkle of coconut flakes.', price: 13.99, category: 'Specialty', imageUrl: 'https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80', status: 'Inactive' },
];

export const mockOrders: Order[] = [
  { id: 'FS-8432', customerName: 'John Doe', totalAmount: 33.98, status: OrderStatus.Delivered, date: '2023-10-26', items: [{name: 'Inferno Blaze', quantity: 2, price: 15.99, imageUrl: mockPizzas[0].imageUrl}], address: '123 Main St, Flavor Town', driver: { name: 'Mike', avatarUrl: 'https://i.pravatar.cc/150?u=driver1' }, chatHistory: [{id: 1, sender: 'Driver', text: 'On my way!', timestamp: '10:30 AM', avatarUrl: 'https://i.pravatar.cc/150?u=driver1'}]},
  { id: 'FS-8431', customerName: 'Jane Smith', totalAmount: 17.99, status: OrderStatus.Preparing, date: '2023-10-26', items: [{name: 'The Meateor', quantity: 1, price: 17.99, imageUrl: mockPizzas[1].imageUrl}], address: '456 Oak Ave, Culinary City', driver: { name: 'Dave', avatarUrl: 'https://i.pravatar.cc/150?u=driver2' }, chatHistory: []},
  { id: 'FS-8430', customerName: 'Bob Johnson', totalAmount: 14.99, status: OrderStatus.Pending, date: '2023-10-26', items: [{name: 'Veggie Volcano', quantity: 1, price: 14.99, imageUrl: mockPizzas[2].imageUrl}], address: '789 Pine Ln, Gastro Village'},
  { id: 'FS-8429', customerName: 'Alice Williams', totalAmount: 27.98, status: OrderStatus.Cancelled, date: '2023-10-25', items: [{name: 'Tropic Thunder', quantity: 2, price: 13.99, imageUrl: mockPizzas[3].imageUrl}], address: '101 Maple Dr, Spice District'},
];

export const allPermissions: { id: Permission, label: string, isStaff: boolean }[] = [
    { id: 'viewDashboard', label: 'View Dashboard', isStaff: true },
    { id: 'manageMenu', label: 'Manage Menu', isStaff: true },
    { id: 'viewOrders', label: 'View Orders', isStaff: true },
    { id: 'manageCategories', label: 'Manage Categories', isStaff: true },
    { id: 'manageOffers', label: 'Manage Offers', isStaff: false },
    { id: 'manageGallery', label: 'Manage Gallery', isStaff: true },
    { id: 'manageUsers', label: 'Manage Users', isStaff: false },
    { id: 'manageRoles', label: 'Manage Base Roles', isStaff: false },
    { id: 'manageCustomRoles', label: 'Manage Custom Roles', isStaff: false },
    { id: 'manageReviews', label: 'Manage Reviews', isStaff: true },
    { id: 'manageEmployees', label: 'Manage Employees', isStaff: false },
    { id: 'manageInventory', label: 'Manage Inventory', isStaff: true },
    { id: 'viewReports', label: 'View Reports', isStaff: true },
    { id: 'viewLiveMap', label: 'View Live Map', isStaff: true },
    { id: 'manageSettings', label: 'Manage Settings', isStaff: false },
    { id: 'viewFinance', label: 'View Finance', isStaff: false },
    { id: 'manageIncome', label: 'Manage Income', isStaff: false },
    { id: 'manageExpenses', label: 'Manage Expenses', isStaff: false },
    { id: 'manageIncomeCategories', label: 'Manage Income Categories', isStaff: false },
    { id: 'manageExpenseCategories', label: 'Manage Expense Categories', isStaff: false },
];

export const mockRoles: Role[] = [
  {
    id: 1,
    name: 'Admin',
    isSystem: true,
    permissions: allPermissions.map(p => p.id)
  },
  {
    id: 2,
    name: 'Staff',
    isSystem: true,
    permissions: ['viewDashboard', 'manageMenu', 'viewOrders', 'manageCategories', 'manageReviews', 'manageInventory']
  },
  {
    id: 3,
    name: 'Customer',
    isSystem: true,
    permissions: [],
  },
  {
    id: 101,
    name: 'Shift Lead',
    isSystem: false,
    permissions: ['viewDashboard', 'manageMenu', 'viewOrders', 'manageCategories', 'manageReviews', 'manageInventory', 'manageGallery', 'viewReports', 'viewLiveMap']
  }
];

export const mockUsers: User[] = [
  { id: 1, name: 'Admin Andy', email: 'admin@fireslice.com', role: 'Admin', avatarUrl: 'https://i.pravatar.cc/150?u=admin' },
  { id: 2, name: 'Staff Sarah', email: 'staff@fireslice.com', role: 'Staff', avatarUrl: 'https://i.pravatar.cc/150?u=staff' },
  { id: 3, name: 'Manager Mike', email: 'manager@fireslice.com', role: 'Shift Lead', avatarUrl: 'https://i.pravatar.cc/150?u=manager' },
];

export const mockReviews: Review[] = [
  { id: 1, customerName: 'Emily Clark', avatarUrl: 'https://i.pravatar.cc/150?u=emily', orderId: 'FS-8432', rating: 5, comment: 'Absolutely amazing! The Inferno Blaze was perfectly spicy and arrived piping hot. Best pizza in town!', date: '2023-10-26', status: 'Responded' },
  { id: 2, customerName: 'David Chen', avatarUrl: 'https://i.pravatar.cc/150?u=david', orderId: 'FS-8431', rating: 4, comment: 'The Meateor pizza was loaded with toppings. Great value for the price. The app was a bit slow though.', date: '2023-10-26', status: 'Pending' },
];

export const mockOffers: Offer[] = [
  { id: 1, title: 'Weekend Warrior', description: 'Get 20% off on all spicy pizzas this weekend.', discount: 20, startDate: '2023-10-27', endDate: '2023-10-29', status: 'Active', imageUrl: 'https://images.unsplash.com/photo-1574126154517-d1e0d89ef734?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80' },
  { id: 2, title: 'Midweek Munchies', description: 'Buy one, get one free on all vegetarian pizzas every Wednesday.', discount: 50, startDate: '2023-10-25', endDate: '2023-11-29', status: 'Active', imageUrl: 'https://images.unsplash.com/photo-1604382354936-07c5d9983d34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80' },
];

export const mockCategories: Category[] = [
    {id: 1, name: "Spicy", description: "Pizzas that pack a punch.", pizzaCount: 3, status: 'Active' },
    {id: 2, name: "Vegetarian", description: "Meat-free delights.", pizzaCount: 5, status: 'Active' },
    {id: 3, name: "Meat Lovers", description: "For the carnivores.", pizzaCount: 4, status: 'Inactive' },
];

export const mockRiders: Rider[] = [
  { id: 1, name: 'Mike', orderId: 'FS-8431', position: { lat: 41.881, lng: -87.625 } },
  { id: 2, name: 'Dave', orderId: 'FS-8433', position: { lat: 41.875, lng: -87.635 } },
  { id: 3, name: 'Anna', orderId: 'FS-8434', position: { lat: 41.885, lng: -87.620 } },
];

export const mockInventory: InventoryItem[] = [
    {id: 1, name: "Pizza Dough", category: 'Dry Goods', stock: 50, unit: 'kg', status: 'In Stock'},
    {id: 2, name: "Mozzarella Cheese", category: 'Dairy', stock: 20, unit: 'kg', status: 'In Stock'},
    {id: 3, name: "Pepperoni", category: 'Meat', stock: 8, unit: 'kg', status: 'Low Stock'},
    {id: 4, name: "Canned Tomatoes", category: 'Produce', stock: 100, unit: 'units', status: 'In Stock'},
    {id: 5, name: "Flour", category: 'Dry Goods', stock: 0, unit: 'kg', status: 'Out of Stock'},
];

export const mockEmployees: Employee[] = [
    {id: 1, name: "Gordon Ramsay", role: 'Chef', shift: 'Evening', status: 'Active', hireDate: '2022-01-15', avatarUrl: 'https://i.pravatar.cc/150?u=emp1'},
    {id: 2, name: "John Wick", role: 'Driver', shift: 'Night', status: 'Active', hireDate: '2022-03-20', avatarUrl: 'https://i.pravatar.cc/150?u=emp2'},
    {id: 3, name: "Jane Austin", role: 'Manager', shift: 'Morning', status: 'On Leave', hireDate: '2021-05-10', avatarUrl: 'https://i.pravatar.cc/150?u=emp3'},
];

export const mockGalleryFolders: GalleryFolder[] = [
    { id: 1, name: 'Pizza Shots' },
    { id: 2, name: 'Restaurant Interior' },
    { id: 3, name: 'Promotional Banners' },
];

export const mockGalleryImages: GalleryImage[] = [
    { id: 1, name: 'Classic Pepperoni', url: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=876&q=80', folderId: 1 },
    { id: 2, name: 'Dining Area', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80', folderId: 2 },
    { id: 3, name: 'Summer Special Poster', url: 'https://images.unsplash.com/photo-1552590635-b38d58593a20?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80', folderId: 3 },
    { id: 4, name: 'Margherita Close-up', url: 'https://images.unsplash.com/photo-1598021680133-eb3a73321433?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=464&q=80', folderId: 1 },
    { id: 5, name: 'No Folder Test', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', folderId: null },
];

export const mockIncomeCategories: IncomeCategory[] = [
    { id: 1, name: 'Catering Service' },
    { id: 2, name: 'Manual Sale' },
    { id: 3, name: 'Merchandise' },
];

export const mockExpenseCategories: ExpenseCategory[] = [
    { id: 1, name: 'Ingredients' },
    { id: 2, name: 'Salaries' },
    { id: 3, name: 'Rent' },
    { id: 4, name: 'Marketing' },
    { id: 5, name: 'Utilities' },
];

export const mockTransactions: Transaction[] = [
    // Auto-generated from sales
    { id: 1, date: '2023-10-26', description: 'Sale from Order #FS-8432', category: 'Online Sale', type: TransactionType.Income, amount: 33.98, isSale: true },
    { id: 2, date: '2023-10-26', description: 'Sale from Order #FS-8431', category: 'Online Sale', type: TransactionType.Income, amount: 17.99, isSale: true },
    { id: 3, date: '2023-10-25', description: 'Sale from Order #FS-8429', category: 'Online Sale', type: TransactionType.Income, amount: 27.98, isSale: true },
    // Manual Expenses
    { id: 4, date: '2023-10-25', description: 'Weekly vegetable supply', category: 'Ingredients', type: TransactionType.Expense, amount: 250.00, paymentMethod: 'Credit Card', isSale: false },
    { id: 5, date: '2023-10-24', description: 'Facebook ad campaign', category: 'Marketing', type: TransactionType.Expense, amount: 150.00, paymentMethod: 'Credit Card', isSale: false },
    { id: 6, date: '2023-10-20', description: 'October rent payment', category: 'Rent', type: TransactionType.Expense, amount: 2500.00, paymentMethod: 'Bank Transfer', isSale: false },
    // Manual Income
    { id: 7, date: '2023-10-22', description: 'Catering for office party', category: 'Catering Service', type: TransactionType.Income, amount: 500.00, paymentMethod: 'Bank Transfer', isSale: false },
];

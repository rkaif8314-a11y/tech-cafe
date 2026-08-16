import React, { useState } from 'react';
import { 
  UserRole, 
  StudentScreen, 
  AdminTab, 
  DeliveryTab, 
  MenuItem, 
  CartItem, 
  Order, 
  OrderStatus, 
  DeliveryTask, 
  StudentUser 
} from './types';
import { 
  INITIAL_MENU_ITEMS, 
  INITIAL_ORDERS, 
  INITIAL_DELIVERY_TASKS, 
  CURRENT_STUDENT_USER 
} from './data/mockData';

// Shared Components
import { TopPortalSwitcher } from './components/Shared/TopPortalSwitcher';
import { DeviceFrame } from './components/Shared/DeviceFrame';

// Student Portal Screens
import { VerificationScreen } from './components/StudentApp/VerificationScreen';
import { HomeScreen } from './components/StudentApp/HomeScreen';
import { ProductDetailModal } from './components/StudentApp/ProductDetailModal';
import { CheckoutScreen } from './components/StudentApp/CheckoutScreen';
import { OrderTrackingScreen } from './components/StudentApp/OrderTrackingScreen';
import { OrderHistoryScreen } from './components/StudentApp/OrderHistoryScreen';
import { SearchScreen } from './components/StudentApp/SearchScreen';
import { StudentProfileScreen } from './components/StudentApp/StudentProfileScreen';

// Tech Cafe Dashboard (Kitchen Admin)
import { DashboardLayout } from './components/TechCafeDashboard/DashboardLayout';
import { OrdersManagement } from './components/TechCafeDashboard/OrdersManagement';
import { LiveOrderQueue } from './components/TechCafeDashboard/LiveOrderQueue';
import { MenuManagement } from './components/TechCafeDashboard/MenuManagement';
import { AnalyticsView } from './components/TechCafeDashboard/AnalyticsView';
import { InventoryView } from './components/TechCafeDashboard/InventoryView';
import { SettingsView } from './components/TechCafeDashboard/SettingsView';

// Delivery Partner App
import { DeliveryTasks } from './components/DeliveryPartner/DeliveryTasks';
import { ActiveDelivery } from './components/DeliveryPartner/ActiveDelivery';
import { EarningsView } from './components/DeliveryPartner/EarningsView';
import { DeliveryProfile } from './components/DeliveryPartner/DeliveryProfile';

export default function App() {
  // Global Navigation State
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [studentScreen, setStudentScreen] = useState<StudentScreen>('home');
  const [adminTab, setAdminTab] = useState<AdminTab>('orders_cards');
  const [deliveryTab, setDeliveryTab] = useState<DeliveryTab>('tasks');
  const [useDeviceFrame, setUseDeviceFrame] = useState(true);

  // Application Data State
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [deliveryTasks, setDeliveryTasks] = useState<DeliveryTask[]>(INITIAL_DELIVERY_TASKS);
  const [studentUser, setStudentUser] = useState<StudentUser>(CURRENT_STUDENT_USER);

  // Cart & Active Detail State
  const [cart, setCart] = useState<CartItem[]>([
    {
      item: INITIAL_MENU_ITEMS[0], // Veg Maharaja Burger
      quantity: 1,
      selectedCustomizations: [{ id: 'c1', name: 'Extra Cheese', price: 20 }]
    },
    {
      item: INITIAL_MENU_ITEMS[7], // Cold Coffee
      quantity: 1,
      selectedCustomizations: []
    }
  ]);
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<MenuItem | null>(null);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order>(INITIAL_ORDERS[4]); // #ORD-4921 active order
  const [activeDeliveryTask, setActiveDeliveryTask] = useState<DeliveryTask | undefined>(INITIAL_DELIVERY_TASKS[3]); // #84920
  
  // Kitchen & Delivery Partner Status
  const [isKitchenOpen, setIsKitchenOpen] = useState(true);
  const [isDeliveryOnline, setIsDeliveryOnline] = useState(true);

  // Cart Handlers
  const handleAddToCart = (cartItem: CartItem) => {
    const existingIndex = cart.findIndex(
      ci => ci.item.id === cartItem.item.id && 
      JSON.stringify(ci.selectedCustomizations) === JSON.stringify(cartItem.selectedCustomizations)
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += cartItem.quantity;
      setCart(updated);
    } else {
      setCart([...cart, cartItem]);
    }
  };

  const handleUpdateCartQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      setCart(cart.filter((_, i) => i !== index));
    } else {
      const updated = [...cart];
      updated[index].quantity = newQty;
      setCart(updated);
    }
  };

  // Place Order Handler (synchronizes into kitchen queue and delivery tasks)
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setActiveTrackingOrder(newOrder);
    setCart([]);

    // If it's a delivery order, create a delivery task for campus riders
    if (newOrder.orderType === 'delivery') {
      const newTask: DeliveryTask = {
        id: `task-${Date.now()}`,
        orderCode: newOrder.displayId,
        payout: 18,
        pickupLocation: 'Tech Cafe Kitchen',
        dropOffLocation: `${newOrder.customerHostel}, ${newOrder.customerRoom}`,
        customerName: newOrder.customerName,
        customerPhone: newOrder.customerPhone,
        itemsSummary: newOrder.items.map(i => `${i.quantity}x ${i.name}`).join(', '),
        status: 'available',
        estimatedDistance: '0.8 km'
      };
      setDeliveryTasks([newTask, ...deliveryTasks]);
    }

    setStudentScreen('tracking');
  };

  // Order Status Updates (Kitchen Admin Actions)
  const handleUpdateOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(o => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );

    // If the currently tracked student order is updated, sync it
    if (activeTrackingOrder && activeTrackingOrder.id === orderId) {
      setActiveTrackingOrder(prev => ({ ...prev, status: nextStatus }));
    }
  };

  // Menu Management Handlers
  const handleToggleStock = (itemId: string) => {
    setMenuItems(prev =>
      prev.map(item => (item.id === itemId ? { ...item, inStock: !item.inStock } : item))
    );
  };

  const handleAddMenuItem = (item: MenuItem) => {
    setMenuItems([item, ...menuItems]);
  };

  const handleDeleteMenuItem = (itemId: string) => {
    setMenuItems(prev => prev.filter(item => item.id !== itemId));
  };

  // Delivery Partner Handlers
  const handleAcceptDeliveryTask = (taskId: string) => {
    const targetTask = deliveryTasks.find(t => t.id === taskId);
    if (!targetTask) return;

    const updatedTask: DeliveryTask = { ...targetTask, status: 'accepted' };
    setDeliveryTasks(prev => prev.map(t => (t.id === taskId ? updatedTask : t)));
    setActiveDeliveryTask(updatedTask);
    setDeliveryTab('active_delivery');
  };

  const handleRejectDeliveryTask = (taskId: string) => {
    setDeliveryTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleCompleteDelivery = (taskId: string) => {
    setDeliveryTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, status: 'delivered' } : t))
    );
    setActiveDeliveryTask(undefined);
    setDeliveryTab('tasks');
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col selection:bg-orange-500 selection:text-white">
      {/* Top Universal Portal Switcher */}
      <TopPortalSwitcher
        currentRole={currentRole}
        onChangeRole={(role) => setCurrentRole(role)}
        studentScreen={studentScreen}
        onSelectStudentScreen={(screen) => setStudentScreen(screen)}
        adminTab={adminTab}
        onSelectAdminTab={(tab) => setAdminTab(tab)}
        deliveryTab={deliveryTab}
        onSelectDeliveryTab={(tab) => setDeliveryTab(tab)}
        useDeviceFrame={useDeviceFrame}
        onToggleDeviceFrame={() => setUseDeviceFrame(!useDeviceFrame)}
      />

      {/* Main View Portals */}
      <div className="flex-1">
        {/* ========================================================================= */}
        {/* 1. STUDENT APP PORTAL */}
        {/* ========================================================================= */}
        {currentRole === 'student' && (
          <DeviceFrame enabled={useDeviceFrame}>
            {studentScreen === 'verification' && (
              <VerificationScreen
                onVerified={(roll) => {
                  setStudentUser(prev => ({ ...prev, rollNumber: roll, isVerified: true }));
                  setStudentScreen('home');
                }}
                onBack={() => setStudentScreen('home')}
              />
            )}

            {studentScreen === 'home' && (
              <HomeScreen
                menuItems={menuItems}
                onSelectItem={(item) => setSelectedItemForDetail(item)}
                cart={cart}
                currentScreen={studentScreen}
                onNavigate={(screen) => setStudentScreen(screen)}
                selectedLocation={`${studentUser.hostel}, Room ${studentUser.roomNumber}`}
              />
            )}

            {studentScreen === 'search' && (
              <SearchScreen
                menuItems={menuItems}
                onSelectItem={(item) => setSelectedItemForDetail(item)}
                onNavigate={(screen) => setStudentScreen(screen)}
              />
            )}

            {studentScreen === 'checkout' && (
              <CheckoutScreen
                cart={cart}
                onUpdateQuantity={handleUpdateCartQuantity}
                onPlaceOrder={handlePlaceOrder}
                onBack={() => setStudentScreen('home')}
              />
            )}

            {studentScreen === 'tracking' && (
              <OrderTrackingScreen
                order={activeTrackingOrder}
                onBack={() => setStudentScreen('home')}
                onUpdateStatus={(id, status) => handleUpdateOrderStatus(id, status)}
              />
            )}

            {studentScreen === 'history' && (
              <OrderHistoryScreen
                orders={orders}
                onNavigate={(screen) => setStudentScreen(screen)}
                onTrackOrder={(order) => {
                  setActiveTrackingOrder(order);
                  setStudentScreen('tracking');
                }}
                onReorder={(order) => {
                  // Add order items to cart
                  const newCartItems: CartItem[] = order.items.map(item => {
                    const match = menuItems.find(m => m.name === item.name) || menuItems[0];
                    return {
                      item: match,
                      quantity: item.quantity,
                      selectedCustomizations: []
                    };
                  });
                  setCart(newCartItems);
                  setStudentScreen('checkout');
                }}
              />
            )}

            {studentScreen === 'profile' && (
              <StudentProfileScreen
                user={studentUser}
                onNavigate={(screen) => setStudentScreen(screen)}
                onReverify={() => setStudentScreen('verification')}
              />
            )}

            {/* Product Customization Modal */}
            {selectedItemForDetail && (
              <ProductDetailModal
                item={selectedItemForDetail}
                onClose={() => setSelectedItemForDetail(null)}
                onAddToCart={handleAddToCart}
              />
            )}
          </DeviceFrame>
        )}

        {/* ========================================================================= */}
        {/* 2. TECH CAFE KITCHEN DASHBOARD PORTAL */}
        {/* ========================================================================= */}
        {currentRole === 'kitchen_admin' && (
          <DashboardLayout
            currentTab={adminTab}
            onSelectTab={(tab) => setAdminTab(tab)}
            orders={orders}
            isKitchenOpen={isKitchenOpen}
            onToggleKitchen={() => setIsKitchenOpen(!isKitchenOpen)}
          >
            {adminTab === 'orders_cards' && (
              <OrdersManagement
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}

            {adminTab === 'live_queue' && (
              <LiveOrderQueue
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
              />
            )}

            {adminTab === 'menu' && (
              <MenuManagement
                menuItems={menuItems}
                onToggleStock={handleToggleStock}
                onAddItem={handleAddMenuItem}
                onDeleteItem={handleDeleteMenuItem}
              />
            )}

            {adminTab === 'analytics' && (
              <AnalyticsView />
            )}

            {adminTab === 'inventory' && (
              <InventoryView />
            )}

            {adminTab === 'settings' && (
              <SettingsView />
            )}
          </DashboardLayout>
        )}

        {/* ========================================================================= */}
        {/* 3. DELIVERY PARTNER PORTAL */}
        {/* ========================================================================= */}
        {currentRole === 'delivery_partner' && (
          <DeviceFrame enabled={useDeviceFrame}>
            {deliveryTab === 'tasks' && (
              <DeliveryTasks
                tasks={deliveryTasks}
                activeTask={activeDeliveryTask}
                onAcceptTask={handleAcceptDeliveryTask}
                onRejectTask={handleRejectDeliveryTask}
                onOpenActiveTask={() => setDeliveryTab('active_delivery')}
                currentTab={deliveryTab}
                onNavigateTab={(tab) => setDeliveryTab(tab)}
                isOnline={isDeliveryOnline}
                onToggleOnline={() => setIsDeliveryOnline(!isDeliveryOnline)}
              />
            )}

            {deliveryTab === 'active_delivery' && (
              activeDeliveryTask ? (
                <ActiveDelivery
                  task={activeDeliveryTask}
                  onBack={() => setDeliveryTab('tasks')}
                  onCompleteDelivery={handleCompleteDelivery}
                />
              ) : (
                <DeliveryTasks
                  tasks={deliveryTasks}
                  activeTask={activeDeliveryTask}
                  onAcceptTask={handleAcceptDeliveryTask}
                  onRejectTask={handleRejectDeliveryTask}
                  onOpenActiveTask={() => setDeliveryTab('active_delivery')}
                  currentTab={deliveryTab}
                  onNavigateTab={(tab) => setDeliveryTab(tab)}
                  isOnline={isDeliveryOnline}
                  onToggleOnline={() => setIsDeliveryOnline(!isDeliveryOnline)}
                />
              )
            )}

            {deliveryTab === 'earnings' && (
              <EarningsView onNavigateTab={(tab) => setDeliveryTab(tab)} />
            )}

            {deliveryTab === 'profile' && (
              <DeliveryProfile onNavigateTab={(tab) => setDeliveryTab(tab)} />
            )}
          </DeviceFrame>
        )}
      </div>
    </div>
  );
}

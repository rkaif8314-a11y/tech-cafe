import React, { useEffect, useState } from 'react';
import { supabase } from './lib/supabaseClient';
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
  StudentUser,
} from './types';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  INITIAL_DELIVERY_TASKS,
  CURRENT_STUDENT_USER,
} from './data/mockData';

import { DeviceFrame } from './components/Shared/DeviceFrame';

import { VerificationScreen } from './components/StudentApp/VerificationScreen';
import { HomeScreen } from './components/StudentApp/HomeScreen';
import { ProductDetailModal } from './components/StudentApp/ProductDetailModal';
import { CheckoutScreen } from './components/StudentApp/CheckoutScreen';
import { OrderTrackingScreen } from './components/StudentApp/OrderTrackingScreen';
import { OrderHistoryScreen } from './components/StudentApp/OrderHistoryScreen';
import { SearchScreen } from './components/StudentApp/SearchScreen';
import { StudentProfileScreen } from './components/StudentApp/StudentProfileScreen';

import { DashboardLayout } from './components/TechCafeDashboard/DashboardLayout';
import { OrdersManagement } from './components/TechCafeDashboard/OrdersManagement';
import { LiveOrderQueue } from './components/TechCafeDashboard/LiveOrderQueue';
import { MenuManagement } from './components/TechCafeDashboard/MenuManagement';
import { AnalyticsView } from './components/TechCafeDashboard/AnalyticsView';
import { InventoryView } from './components/TechCafeDashboard/InventoryView';
import { SettingsView } from './components/TechCafeDashboard/SettingsView';

import { DeliveryTasks } from './components/DeliveryPartner/DeliveryTasks';
import { ActiveDelivery } from './components/DeliveryPartner/ActiveDelivery';
import { EarningsView } from './components/DeliveryPartner/EarningsView';
import { DeliveryProfile } from './components/DeliveryPartner/DeliveryProfile';

import {
  addMenuItem as persistAddMenuItem,
  createDeliveryTask,
  createOrder,
  deleteMenuItem as persistDeleteMenuItem,
  fetchDeliveryTasks,
  fetchMenu,
  fetchOrders,
  updateDeliveryTask,
  updateMenuStock,
  updateOrderStatus,
} from './lib/supabaseRest';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('student');
  const [roleLoading, setRoleLoading] = useState(true);
  const [studentScreen, setStudentScreen] = useState<StudentScreen>('home');
  const [adminTab, setAdminTab] = useState<AdminTab>('orders_cards');
  const [deliveryTab, setDeliveryTab] = useState<DeliveryTab>('tasks');

  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [deliveryTasks, setDeliveryTasks] = useState<DeliveryTask[]>(INITIAL_DELIVERY_TASKS);
  const [studentUser, setStudentUser] = useState<StudentUser>(CURRENT_STUDENT_USER);
  const [cloudConnected, setCloudConnected] = useState(false);

  const [cart, setCart] = useState<CartItem[]>([
    {
      item: INITIAL_MENU_ITEMS[0],
      quantity: 1,
      selectedCustomizations: [{ id: 'c1', name: 'Extra Cheese', price: 20 }],
    },
    {
      item: INITIAL_MENU_ITEMS[7],
      quantity: 1,
      selectedCustomizations: [],
    },
  ]);
  const [selectedItemForDetail, setSelectedItemForDetail] = useState<MenuItem | null>(null);
  const [activeTrackingOrder, setActiveTrackingOrder] = useState<Order>(INITIAL_ORDERS[4]);
  const [activeDeliveryTask, setActiveDeliveryTask] = useState<DeliveryTask | undefined>(INITIAL_DELIVERY_TASKS[3]);

  const [isKitchenOpen, setIsKitchenOpen] = useState(true);
  const [isDeliveryOnline, setIsDeliveryOnline] = useState(true);

  // Supabase AuthGate is the app's authentication boundary. Keep portal role
  // resolution on the same session/profile source so the UI cannot drift from
  // the authenticated account used by the data layer.
  useEffect(() => {
    let cancelled = false;

    const loadRole = async (userId: string) => {
      try {
        const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
        if (error) throw error;

        const rawRole = data ? String(data.role || 'student') : 'student';
        const normalizedRole: UserRole =
          rawRole === 'delivery_partner'
            ? 'delivery_partner'
            : rawRole === 'kitchen_admin' || rawRole === 'admin'
              ? 'kitchen_admin'
              : 'student';

        if (!cancelled) {
          setCurrentRole(normalizedRole);
          if (normalizedRole === 'student' && data) {
            setStudentUser((previous) => ({
              ...previous,
              name: String(data.name || data.full_name || previous.name),
              email: String(data.email || previous.email),
              rollNumber: String(data.student_id || data.studentId || data.roll_number || previous.rollNumber),
              hostel: String(data.hostel || previous.hostel),
              roomNumber: String(data.room_number || data.roomNumber || previous.roomNumber),
              phone: String(data.phone || previous.phone),
            }));
          }
        }
      } catch (error) {
        console.error('Could not load Tech Cafe role:', error);
        if (!cancelled) setCurrentRole('student');
      }
    };

    const loadSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (cancelled) return;
      if (!data.session?.user) {
        setCurrentRole('student');
        setRoleLoading(false);
        return;
      }
      await loadRole(data.session.user.id);
      if (!cancelled) setRoleLoading(false);
    };

    void loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (cancelled || event === 'INITIAL_SESSION') return;
      setRoleLoading(true);
      if (!session?.user) {
        setCurrentRole('student');
        setRoleLoading(false);
        return;
      }
      await loadRole(session.user.id);
      if (!cancelled) setRoleLoading(false);
    });

    return () => {
      cancelled = true;
      listener.subscription.unsubscribe();
    };
  }, []);

  // Load persistent production data from Supabase. The bundled mock data remains a safe offline fallback.
  useEffect(() => {
    let cancelled = false;

    const loadCloudData = async () => {
      try {
        const [cloudMenu, cloudOrders, cloudTasks] = await Promise.all([
          fetchMenu(),
          fetchOrders(),
          fetchDeliveryTasks(),
        ]);

        if (cancelled) return;

        if (cloudMenu.length) setMenuItems(cloudMenu);
        if (cloudOrders.length) {
          setOrders(cloudOrders);
          setActiveTrackingOrder((current) => cloudOrders.find((o) => o.id === current.id) || cloudOrders[0]);
        }
        if (cloudTasks.length) {
          setDeliveryTasks(cloudTasks);
          setActiveDeliveryTask((current) => current ? cloudTasks.find((t) => t.id === current.id) || cloudTasks[0] : cloudTasks[0]);
        }
        setCloudConnected(true);
      } catch (error) {
        console.warn('Tech Cafe cloud data unavailable; using local demo data.', error);
        setCloudConnected(false);
      }
    };

    void loadCloudData();
    const interval = window.setInterval(() => void loadCloudData(), 10000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, []);

  const handleAddToCart = (cartItem: CartItem) => {
    const existingIndex = cart.findIndex(
      (ci) =>
        ci.item.id === cartItem.item.id &&
        JSON.stringify(ci.selectedCustomizations) === JSON.stringify(cartItem.selectedCustomizations),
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

  const handlePlaceOrder = async (newOrder: Order) => {
    try {
      const savedOrder = cloudConnected ? await createOrder(newOrder) : newOrder;
      setOrders((previous) => [savedOrder, ...previous.filter((o) => o.id !== savedOrder.id)]);
      setActiveTrackingOrder(savedOrder);
      setCart([]);

      if (savedOrder.orderType === 'delivery') {
        const newTask: DeliveryTask = {
          id: `task-${Date.now()}`,
          orderCode: savedOrder.displayId,
          payout: 18,
          pickupLocation: 'Tech Cafe Kitchen',
          dropOffLocation: `${savedOrder.customerHostel}, ${savedOrder.customerRoom}`,
          customerName: savedOrder.customerName,
          customerPhone: savedOrder.customerPhone,
          itemsSummary: savedOrder.items.map((i) => `${i.quantity}x ${i.name}`).join(', '),
          status: 'available',
          estimatedDistance: '0.8 km',
        };
        setDeliveryTasks((previous) => [newTask, ...previous]);
        if (cloudConnected) {
          try {
            await createDeliveryTask(newTask, savedOrder.id);
          } catch (error) {
            console.warn('Delivery task persistence failed:', error);
          }
        }
      }
    } catch (error) {
      console.error('Order persistence failed:', error);
      setOrders((previous) => [newOrder, ...previous]);
      setActiveTrackingOrder(newOrder);
      setCart([]);
    }

    setStudentScreen('tracking');
  };

  const handleUpdateOrderStatus = async (orderId: string, nextStatus: OrderStatus) => {
    const previousOrders = orders;
    const previousTrackingOrder = activeTrackingOrder;

    setOrders((prevOrders) => prevOrders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    setActiveTrackingOrder((prev) => (prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev));

    if (cloudConnected && !orderId.startsWith('ord-')) {
      try {
        await updateOrderStatus(orderId, nextStatus);
      } catch (error) {
        console.warn('Order status persistence failed; reverting local change:', error);
        setOrders(previousOrders);
        setActiveTrackingOrder(previousTrackingOrder);
      }
    }
  };

  const handleToggleStock = async (itemId: string) => {
    const previousMenuItems = menuItems;
    const currentItem = menuItems.find((item) => item.id === itemId);
    if (!currentItem) return;
    const nextValue = !currentItem.inStock;

    setMenuItems((prev) => prev.map((item) => (item.id === itemId ? { ...item, inStock: nextValue } : item)));

    if (cloudConnected) {
      try {
        await updateMenuStock(itemId, nextValue);
      } catch (error) {
        console.warn('Stock persistence failed; reverting local change:', error);
        setMenuItems(previousMenuItems);
      }
    }
  };

  const handleAddMenuItem = async (item: MenuItem) => {
    const previousMenuItems = menuItems;
    setMenuItems((previous) => [item, ...previous]);
    if (cloudConnected) {
      try {
        await persistAddMenuItem(item);
      } catch (error) {
        console.warn('Menu item persistence failed; reverting local change:', error);
        setMenuItems(previousMenuItems);
      }
    }
  };

  const handleDeleteMenuItem = async (itemId: string) => {
    const previousMenuItems = menuItems;
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
    if (cloudConnected) {
      try {
        await persistDeleteMenuItem(itemId);
      } catch (error) {
        console.warn('Menu delete persistence failed; restoring local item:', error);
        setMenuItems(previousMenuItems);
      }
    }
  };

  const handleAcceptDeliveryTask = async (taskId: string) => {
    const previousTasks = deliveryTasks;
    const previousActiveTask = activeDeliveryTask;
    const targetTask = deliveryTasks.find((t) => t.id === taskId);
    if (!targetTask) return;

    const updatedTask: DeliveryTask = { ...targetTask, status: 'accepted' };
    setDeliveryTasks((prev) => prev.map((t) => (t.id === taskId ? updatedTask : t)));
    setActiveDeliveryTask(updatedTask);
    setDeliveryTab('active_delivery');

    if (cloudConnected && !taskId.startsWith('task-')) {
      try {
        await updateDeliveryTask(taskId, 'accepted');
      } catch (error) {
        console.warn('Delivery status persistence failed; reverting local change:', error);
        setDeliveryTasks(previousTasks);
        setActiveDeliveryTask(previousActiveTask);
      }
    }
  };

  const handleRejectDeliveryTask = async (taskId: string) => {
    const previousTasks = deliveryTasks;
    setDeliveryTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (cloudConnected && !taskId.startsWith('task-')) {
      try {
        await updateDeliveryTask(taskId, 'rejected');
      } catch (error) {
        console.warn('Delivery rejection persistence failed; restoring local task:', error);
        setDeliveryTasks(previousTasks);
      }
    }
  };

  const handleCompleteDelivery = async (taskId: string) => {
    const previousTasks = deliveryTasks;
    const previousActiveTask = activeDeliveryTask;
    setDeliveryTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: 'delivered' } : t)));
    setActiveDeliveryTask(undefined);
    setDeliveryTab('tasks');

    if (cloudConnected && !taskId.startsWith('task-')) {
      try {
        await updateDeliveryTask(taskId, 'delivered');
      } catch (error) {
        console.warn('Delivery completion persistence failed; reverting local change:', error);
        setDeliveryTasks(previousTasks);
        setActiveDeliveryTask(previousActiveTask);
        setDeliveryTab('active_delivery');
      }
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col selection:bg-orange-500 selection:text-white">
      <div className="flex-1">
        {roleLoading && (
          <div className="min-h-[calc(100vh-52px)] grid place-items-center bg-[#FDFCF7]">
            <div className="text-center">
              <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#D4A373] border-t-transparent" />
              <p className="text-sm font-semibold text-[#4A5D4E]">Loading your Tech Cafe portal…</p>
            </div>
          </div>
        )}
        {!roleLoading && currentRole === 'student' && (
          <DeviceFrame>
            {studentScreen === 'verification' && (
              <VerificationScreen
                onVerified={(roll) => {
                  setStudentUser((prev) => ({ ...prev, rollNumber: roll, isVerified: true }));
                  setStudentScreen('home');
                }}
                onBack={() => setStudentScreen('home')}
              />
            )}

            {studentScreen === 'home' && (
              <HomeScreen
                menuItems={menuItems}
                onSelectItem={setSelectedItemForDetail}
                cart={cart}
                currentScreen={studentScreen}
                onNavigate={setStudentScreen}
                selectedLocation={`${studentUser.hostel}, Room ${studentUser.roomNumber}`}
              />
            )}

            {studentScreen === 'search' && (
              <SearchScreen
                menuItems={menuItems}
                onSelectItem={setSelectedItemForDetail}
                onNavigate={setStudentScreen}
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
                onUpdateStatus={handleUpdateOrderStatus}
              />
            )}

            {studentScreen === 'history' && (
              <OrderHistoryScreen
                orders={orders}
                onNavigate={setStudentScreen}
                onTrackOrder={(order) => {
                  setActiveTrackingOrder(order);
                  setStudentScreen('tracking');
                }}
                onReorder={(order) => {
                  const newCartItems: CartItem[] = order.items.map((item) => {
                    const match = menuItems.find((m) => m.name === item.name) || menuItems[0];
                    return { item: match, quantity: item.quantity, selectedCustomizations: [] };
                  });
                  setCart(newCartItems);
                  setStudentScreen('checkout');
                }}
              />
            )}

            {studentScreen === 'profile' && (
              <StudentProfileScreen
                user={studentUser}
                onNavigate={setStudentScreen}
                onReverify={() => setStudentScreen('verification')}
              />
            )}

            {selectedItemForDetail && (
              <ProductDetailModal
                item={selectedItemForDetail}
                onClose={() => setSelectedItemForDetail(null)}
                onAddToCart={handleAddToCart}
              />
            )}
          </DeviceFrame>
        )}

        {!roleLoading && currentRole === 'kitchen_admin' && (
          <DashboardLayout
            activeTab={adminTab}
            onTabChange={setAdminTab}
            isKitchenOpen={isKitchenOpen}
            isDeliveryOnline={isDeliveryOnline}
            onKitchenToggle={() => setIsKitchenOpen((v) => !v)}
            onDeliveryToggle={() => setIsDeliveryOnline((v) => !v)}
          >
            {adminTab === 'orders_cards' && <OrdersManagement orders={orders} onUpdateStatus={handleUpdateOrderStatus} />}
            {adminTab === 'live_queue' && <LiveOrderQueue orders={orders} onUpdateStatus={handleUpdateOrderStatus} />}
            {adminTab === 'menu' && <MenuManagement menuItems={menuItems} onAddItem={handleAddMenuItem} onDeleteItem={handleDeleteMenuItem} />}
            {adminTab === 'analytics' && <AnalyticsView orders={orders} />}
            {adminTab === 'inventory' && <InventoryView menuItems={menuItems} onToggleStock={handleToggleStock} />}
            {adminTab === 'settings' && <SettingsView />}
          </DashboardLayout>
        )}

        {!roleLoading && currentRole === 'delivery_partner' && (
          <DashboardLayout
            activeTab={deliveryTab}
            onTabChange={setDeliveryTab}
            isKitchenOpen={isKitchenOpen}
            isDeliveryOnline={isDeliveryOnline}
            onKitchenToggle={() => setIsKitchenOpen((v) => !v)}
            onDeliveryToggle={() => setIsDeliveryOnline((v) => !v)}
          >
            {deliveryTab === 'tasks' && <DeliveryTasks tasks={deliveryTasks} onAccept={handleAcceptDeliveryTask} onReject={handleRejectDeliveryTask} />}
            {deliveryTab === 'active_delivery' && <ActiveDelivery task={activeDeliveryTask} onComplete={handleCompleteDelivery} />}
            {deliveryTab === 'earnings' && <EarningsView tasks={deliveryTasks} />}
            {deliveryTab === 'profile' && <DeliveryProfile />}
          </DashboardLayout>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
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

  // The authenticated Firebase profile is the single source for the portal role.
  // Users cannot switch into another portal from the client UI.
  useEffect(() => {
    let cancelled = false;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        if (!cancelled) {
          setCurrentRole('student');
          setRoleLoading(false);
        }
        return;
      }

      try {
        const snapshot = await getDoc(doc(db, 'profiles', user.uid));
        const rawRole = snapshot.exists() ? String(snapshot.data().role || 'student') : 'student';
        const normalizedRole: UserRole =
          rawRole === 'delivery_partner'
            ? 'delivery_partner'
            : rawRole === 'kitchen_admin' || rawRole === 'admin'
              ? 'kitchen_admin'
              : 'student';

        if (!cancelled) {
          setCurrentRole(normalizedRole);
          const data = snapshot.exists() ? snapshot.data() : {};
          if (normalizedRole === 'student') {
            setStudentUser((previous) => ({
              ...previous,
              name: String(data.name || user.displayName || previous.name),
              email: String(data.email || user.email || previous.email),
              rollNumber: String(data.studentId || previous.rollNumber),
              phone: String(data.phone || previous.phone),
            }));
          }
        }
      } catch (error) {
        console.error('Could not load Tech Cafe role:', error);
        if (!cancelled) setCurrentRole('student');
      } finally {
        if (!cancelled) setRoleLoading(false);
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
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
    setOrders((prevOrders) => prevOrders.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o)));
    setActiveTrackingOrder((prev) => (prev && prev.id === orderId ? { ...prev, status: nextStatus } : prev));

    if (cloudConnected && !orderId.startsWith('ord-')) {
      try {
        await updateOrderStatus(orderId, nextStatus);
      } catch (error) {
        console.warn('Order status persistence failed:', error);
      }
    }
  };

  const handleToggleStock = async (itemId: string) => {
    let nextValue = false;
    setMenuItems((prev) => {
      const next = prev.map((item) => {
        if (item.id === itemId) {
          nextValue = !item.inStock;
          return { ...item, inStock: nextValue };
        }
        return item;
      });
      return next;
    });

    if (cloudConnected) {
      try {
        await updateMenuStock(itemId, nextValue);
      } catch (error) {
        console.warn('Stock persistence failed:', error);
      }
    }
  };

  const handleAddMenuItem = async (item: MenuItem) => {
    setMenuItems((previous) => [item, ...previous]);
    if (cloudConnected) {
      try {
        await persistAddMenuItem(item);
      } catch (error) {
        console.warn('Menu item persistence failed:', error);
      }
    }
  };

  const handleDeleteMenuItem = async (itemId: string) => {
    setMenuItems((prev) => prev.filter((item) => item.id !== itemId));
    if (cloudConnected) {
      try {
        await persistDeleteMenuItem(itemId);
      } catch (error) {
        console.warn('Menu delete persistence failed:', error);
      }
    }
  };

  const handleAcceptDeliveryTask = async (taskId: string) => {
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
        console.warn('Delivery status persistence failed:', error);
      }
    }
  };

  const handleRejectDeliveryTask = async (taskId: string) => {
    setDeliveryTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (cloudConnected && !taskId.startsWith('task-')) {
      try {
        await updateDeliveryTask(taskId, 'rejected');
      } catch (error) {
        console.warn('Delivery rejection persistence failed:', error);
      }
    }
  };

  const handleCompleteDelivery = async (taskId: string) => {
    setDeliveryTasks((prev) => prev.map((t) => (t.id === taskId ? { ...t, status: 'delivered' } : t)));
    setActiveDeliveryTask(undefined);
    setDeliveryTab('tasks');

    if (cloudConnected && !taskId.startsWith('task-')) {
      try {
        await updateDeliveryTask(taskId, 'delivered');
      } catch (error) {
        console.warn('Delivery completion persistence failed:', error);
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
          <DeviceFrame enabled={useDeviceFrame}>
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
            currentTab={adminTab}
            onSelectTab={setAdminTab}
            orders={orders}
            isKitchenOpen={isKitchenOpen}
            onToggleKitchen={() => setIsKitchenOpen(!isKitchenOpen)}
          >
            {adminTab === 'orders_cards' && (
              <OrdersManagement orders={orders} onUpdateOrderStatus={handleUpdateOrderStatus} />
            )}
            {adminTab === 'live_queue' && (
              <LiveOrderQueue orders={orders} onUpdateOrderStatus={handleUpdateOrderStatus} />
            )}
            {adminTab === 'menu' && (
              <MenuManagement
                menuItems={menuItems}
                onToggleStock={handleToggleStock}
                onAddItem={handleAddMenuItem}
                onDeleteItem={handleDeleteMenuItem}
              />
            )}
            {adminTab === 'analytics' && <AnalyticsView />}
            {adminTab === 'inventory' && <InventoryView />}
            {adminTab === 'settings' && <SettingsView />}
          </DashboardLayout>
        )}

        {!roleLoading && currentRole === 'delivery_partner' && (
          <DeviceFrame enabled={useDeviceFrame}>
            {deliveryTab === 'tasks' && (
              <DeliveryTasks
                tasks={deliveryTasks}
                activeTask={activeDeliveryTask}
                onAcceptTask={handleAcceptDeliveryTask}
                onRejectTask={handleRejectDeliveryTask}
                onOpenActiveTask={() => setDeliveryTab('active_delivery')}
                currentTab={deliveryTab}
                onNavigateTab={setDeliveryTab}
                isOnline={isDeliveryOnline}
                onToggleOnline={() => setIsDeliveryOnline(!isDeliveryOnline)}
              />
            )}

            {deliveryTab === 'active_delivery' &&
              (activeDeliveryTask ? (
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
                  onNavigateTab={setDeliveryTab}
                  isOnline={isDeliveryOnline}
                  onToggleOnline={() => setIsDeliveryOnline(!isDeliveryOnline)}
                />
              ))}

            {deliveryTab === 'earnings' && <EarningsView onNavigateTab={setDeliveryTab} />}
            {deliveryTab === 'profile' && <DeliveryProfile onNavigateTab={setDeliveryTab} />}
          </DeviceFrame>
        )}
      </div>

      {!roleLoading && cloudConnected && (
        <div className="fixed bottom-3 right-3 z-50 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-lg">
          Live data connected
        </div>
      )}
    </div>
  );
}

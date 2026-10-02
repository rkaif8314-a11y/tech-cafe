import type { DeliveryTask, MenuItem, Order, OrderItemSummary, StudentUser } from '../types';
import { supabase, isSupabaseConfigured, supabaseKey, supabaseUrl } from './supabaseClient';

const SUPABASE_URL = supabaseUrl;
const SUPABASE_KEY = supabaseKey;
const rest = `${SUPABASE_URL}/rest/v1`;
const REQUEST_TIMEOUT_MS = 15_000;

async function request<T>(table: string, init: RequestInit = {}, query = ''): Promise<T> {
  if (!isSupabaseConfigured) throw new Error('Supabase is not configured. Running Tech Cafe in local demo mode.');
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token || SUPABASE_KEY;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${rest}/${table}${query}`, {
      ...init,
      signal: init.signal ?? controller.signal,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        ...(init.headers || {}),
      },
    });
    if (!response.ok) throw new Error(`Supabase ${response.status}: ${await response.text()}`);
    if (response.status === 204) return undefined as T;
    return response.json() as Promise<T>;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('Supabase request timed out. Please check your connection and try again.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
  }
}

const menuFromRow = (r: any): MenuItem => ({ id: r.id, name: r.name, category: r.category, price: Number(r.price), rating: Number(r.rating ?? 4.5), reviewsCount: Number(r.reviews_count ?? 0), description: r.description ?? '', image: r.image ?? '', isVeg: Boolean(r.is_veg), isBestSeller: Boolean(r.is_best_seller), inStock: Boolean(r.in_stock), customizationOptions: Array.isArray(r.customization_options) ? r.customization_options : [] });

const orderFromRows = (r: any, items: any[]): Order => ({
  id: r.id, displayId: r.display_id, customerName: r.customer_name, customerPhone: r.customer_phone ?? '', customerRoll: r.customer_roll,
  customerHostel: r.customer_hostel ?? '', customerRoom: r.customer_room ?? '', orderType: r.order_type,
  items: items.filter(i => i.order_id === r.id).map((i): OrderItemSummary => ({ name: i.name, quantity: Number(i.quantity), price: Number(i.price), notes: i.notes ?? undefined })),
  itemTotal: Number(r.item_total), deliveryFee: Number(r.delivery_fee), tax: Number(r.tax), grandTotal: Number(r.grand_total), status: r.status,
  placedAt: r.placed_at, estimatedMinutes: Number(r.estimated_minutes ?? 15), courierName: r.courier_name ?? undefined, courierPhone: r.courier_phone ?? undefined,
  courierRating: r.courier_rating == null ? undefined : Number(r.courier_rating), deliveryEarnings: r.delivery_earnings == null ? undefined : Number(r.delivery_earnings), pickupOutlet: r.pickup_outlet ?? undefined,
});

const taskFromRow = (r: any): DeliveryTask => ({ id: r.id, orderCode: r.order_code, payout: Number(r.payout), pickupLocation: r.pickup_location, dropOffLocation: r.drop_off_location, customerName: r.customer_name, customerPhone: r.customer_phone ?? '', itemsSummary: r.items_summary ?? '', status: r.status, estimatedDistance: r.estimated_distance ?? '0.5 km' });

export async function fetchMenu(): Promise<MenuItem[]> { return (await request<any[]>('menu_items', {}, '?select=*&order=created_at.asc')).map(menuFromRow); }

export async function fetchOrders(): Promise<Order[]> {
  const [rows, items] = await Promise.all([request<any[]>('orders', {}, '?select=*&order=placed_at.desc&limit=100'), request<any[]>('order_items', {}, '?select=*')]);
  return rows.map(r => orderFromRows(r, items));
}

export async function fetchDeliveryTasks(): Promise<DeliveryTask[]> { return (await request<any[]>('delivery_tasks', {}, '?select=*&order=created_at.desc&limit=100')).map(taskFromRow); }

export async function verifyStudent(rollNumber: string): Promise<StudentUser | null> {
  const normalizedRollNumber = rollNumber.trim();
  if (!normalizedRollNumber) return null;

  // Keep campus verification usable in local/demo deployments. Production
  // deployments with Supabase still validate against the real registry.
  if (!isSupabaseConfigured) {
    return {
      name: 'Tech Cafe Student',
      email: '',
      rollNumber: normalizedRollNumber,
      hostel: 'Hostel',
      roomNumber: '—',
      isVerified: true,
      phone: '',
    };
  }

  const rows = await request<any[]>('profiles', {}, `?select=*&roll_number=eq.${encodeURIComponent(normalizedRollNumber)}&limit=1`);
  if (!rows[0]) return null;
  const r = rows[0];
  return { name: r.name, email: r.email ?? '', rollNumber: r.roll_number, hostel: r.hostel ?? '', roomNumber: r.room_number ?? '', isVerified: Boolean(r.is_verified), phone: r.phone ?? '' };
}

export async function createOrder(order: Order): Promise<Order> {
  const { data: sessionData } = await supabase.auth.getSession();
  const userId = sessionData.session?.user.id;
  if (!userId) throw new Error('You must be signed in to place an order.');

  const created = await request<any[]>('orders', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ user_id: userId, display_id: order.displayId, customer_name: order.customerName, customer_phone: order.customerPhone, customer_roll: order.customerRoll, customer_hostel: order.customerHostel, customer_room: order.customerRoom, order_type: order.orderType, item_total: order.itemTotal, delivery_fee: order.deliveryFee, tax: order.tax, grand_total: order.grandTotal, status: order.status, estimated_minutes: order.estimatedMinutes, courier_name: order.courierName ?? null, courier_phone: order.courierPhone ?? null, courier_rating: order.courierRating ?? null, delivery_earnings: order.deliveryEarnings ?? null, pickup_outlet: order.pickupOutlet ?? null }) });
  const row = created[0];
  await request('order_items', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify(order.items.map(i => ({ order_id: row.id, name: i.name, quantity: i.quantity, price: i.price, notes: i.notes ?? null, customizations: [] }))) });
  return (await fetchOrders()).find(o => o.id === row.id) ?? order;
}

export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> { await request('orders', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ status }) }, `?id=eq.${encodeURIComponent(orderId)}`); }
export async function updateMenuStock(itemId: string, inStock: boolean): Promise<void> { await request('menu_items', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ in_stock: inStock, updated_at: new Date().toISOString() }) }, `?id=eq.${encodeURIComponent(itemId)}`); }

export async function addMenuItem(item: MenuItem): Promise<void> {
  await request('menu_items', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ id: item.id, name: item.name, category: item.category, price: item.price, rating: item.rating, reviews_count: item.reviewsCount, description: item.description, image: item.image, is_veg: item.isVeg, is_best_seller: Boolean(item.isBestSeller), in_stock: item.inStock, customization_options: item.customizationOptions ?? [] }) });
}
export async function deleteMenuItem(itemId: string): Promise<void> { await request('menu_items', { method: 'DELETE' }, `?id=eq.${encodeURIComponent(itemId)}`); }

export async function createDeliveryTask(task: DeliveryTask, orderId?: string): Promise<void> {
  await request('delivery_tasks', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ order_id: orderId ?? null, order_code: task.orderCode, payout: task.payout, pickup_location: task.pickupLocation, drop_off_location: task.dropOffLocation, customer_name: task.customerName, customer_phone: task.customerPhone, items_summary: task.itemsSummary, status: task.status, estimated_distance: task.estimatedDistance }) });
}
export async function updateDeliveryTask(taskId: string, status: DeliveryTask['status']): Promise<void> { await request('delivery_tasks', { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ status, updated_at: new Date().toISOString() }) }, `?id=eq.${encodeURIComponent(taskId)}`); }
export async function isBackendAvailable(): Promise<boolean> { try { await request('menu_items', {}, '?select=id&limit=1'); return true; } catch { return false; } }

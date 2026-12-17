import type { DeliveryTask, MenuItem, Order, OrderItemSummary, StudentUser } from '../types';

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ||
  'https://sgfjrtixmpnnpnnzclia.supabase.co';
const SUPABASE_KEY =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  'sb_publishable_LBJE7o_U-3011Cs0ZeEuxg_20LDrRvN';

const rest = `${SUPABASE_URL}/rest/v1`;

async function request<T>(table: string, init: RequestInit = {}, query = ''): Promise<T> {
  const response = await fetch(`${rest}/${table}${query}`, {
    ...init,
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Supabase ${response.status}: ${body}`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

const menuFromRow = (row: any): MenuItem => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: Number(row.price),
  rating: Number(row.rating ?? 4.5),
  reviewsCount: Number(row.reviews_count ?? 0),
  description: row.description ?? '',
  image: row.image ?? '',
  isVeg: Boolean(row.is_veg),
  isBestSeller: Boolean(row.is_best_seller),
  inStock: Boolean(row.in_stock),
  customizationOptions: Array.isArray(row.customization_options) ? row.customization_options : [],
});

const orderFromRows = (row: any, items: any[]): Order => ({
  id: row.id,
  displayId: row.display_id,
  customerName: row.customer_name,
  customerPhone: row.customer_phone ?? '',
  customerRoll: row.customer_roll,
  customerHostel: row.customer_hostel ?? '',
  customerRoom: row.customer_room ?? '',
  orderType: row.order_type,
  items: items.filter((item) => item.order_id === row.id).map((item): OrderItemSummary => ({
    name: item.name,
    quantity: Number(item.quantity),
    price: Number(item.price),
    notes: item.notes ?? undefined,
  })),
  itemTotal: Number(row.item_total),
  deliveryFee: Number(row.delivery_fee),
  tax: Number(row.tax),
  grandTotal: Number(row.grand_total),
  status: row.status,
  placedAt: row.placed_at,
  estimatedMinutes: Number(row.estimated_minutes ?? 15),
  courierName: row.courier_name ?? undefined,
  courierPhone: row.courier_phone ?? undefined,
  courierRating: row.courier_rating == null ? undefined : Number(row.courier_rating),
  deliveryEarnings: row.delivery_earnings == null ? undefined : Number(row.delivery_earnings),
  pickupOutlet: row.pickup_outlet ?? undefined,
});

const taskFromRow = (row: any): DeliveryTask => ({
  id: row.id,
  orderCode: row.order_code,
  payout: Number(row.payout),
  pickupLocation: row.pickup_location,
  dropOffLocation: row.drop_off_location,
  customerName: row.customer_name,
  customerPhone: row.customer_phone ?? '',
  itemsSummary: row.items_summary ?? '',
  status: row.status,
  estimatedDistance: row.estimated_distance ?? '0.5 km',
});

export async function fetchMenu(): Promise<MenuItem[]> {
  const rows = await request<any[]>('menu_items', {}, '?select=*&order=created_at.asc');
  return rows.map(menuFromRow);
}

export async function fetchOrders(): Promise<Order[]> {
  const [rows, items] = await Promise.all([
    request<any[]>('orders', {}, '?select=*&order=placed_at.desc&limit=100'),
    request<any[]>('order_items', {}, '?select=*'),
  ]);
  return rows.map((row) => orderFromRows(row, items));
}

export async function fetchDeliveryTasks(): Promise<DeliveryTask[]> {
  const rows = await request<any[]>('delivery_tasks', {}, '?select=*&order=created_at.desc&limit=100');
  return rows.map(taskFromRow);
}

export async function verifyStudent(rollNumber: string): Promise<StudentUser | null> {
  const rows = await request<any[]>('profiles', {}, `?select=*&roll_number=eq.${encodeURIComponent(rollNumber)}&limit=1`);
  if (!rows[0]) return null;
  const row = rows[0];
  return {
    name: row.name,
    email: row.email ?? '',
    rollNumber: row.roll_number,
    hostel: row.hostel ?? '',
    roomNumber: row.room_number ?? '',
    isVerified: Boolean(row.is_verified),
    phone: row.phone ?? '',
  };
}

export async function createOrder(order: Order): Promise<Order> {
  const orderRow = {
    display_id: order.displayId,
    customer_name: order.customerName,
    customer_phone: order.customerPhone,
    customer_roll: order.customerRoll,
    customer_hostel: order.customerHostel,
    customer_room: order.customerRoom,
    order_type: order.orderType,
    item_total: order.itemTotal,
    delivery_fee: order.deliveryFee,
    tax: order.tax,
    grand_total: order.grandTotal,
    status: order.status,
    estimated_minutes: order.estimatedMinutes,
    courier_name: order.courierName ?? null,
    courier_phone: order.courierPhone ?? null,
    courier_rating: order.courierRating ?? null,
    delivery_earnings: order.deliveryEarnings ?? null,
    pickup_outlet: order.pickupOutlet ?? null,
  };

  const created = await request<any[]>('orders', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(orderRow),
  });
  const row = created[0];

  await request('order_items', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify(order.items.map((item) => ({
      order_id: row.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      notes: item.notes ?? null,
      customizations: [],
    }))),
  });

  const [saved] = await Promise.all([
    fetchOrders(),
  ]);
  return saved.find((item) => item.id === row.id) ?? order;
}

export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
  await request('orders', {
    method: 'PATCH',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  }, `?id=eq.${encodeURIComponent(orderId)}`);
}

export async function updateMenuStock(itemId: string, inStock: boolean): Promise<void> {
  await request('menu_items', {
    method: 'PATCH',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ in_stock: inStock, updated_at: new Date().toISOString() }),
  }, `?id=eq.${encodeURIComponent(itemId)}`);
}

export async function addMenuItem(item: MenuItem): Promise<void> {
  await request('menu_items', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({
      id: item.id,
      name: item.name,
      category: item.category,
      price: item.price,
      rating: item.rating,
      reviews_count: item.reviewsCount,
      description: item.description,
      image: item.image,
      is_veg: item.isVeg,
      is_best_seller: Boolean(item.isBestSeller),
      in_stock: item.inStock,
      customization_options: item.customizationOptions ?? [],
    }),
  });
}

export async function deleteMenuItem(itemId: string): Promise<void> {
  await request('menu_items', { method: 'DELETE' }, `?id=eq.${encodeURIComponent(itemId)}`);
}

export async function createDeliveryTask(task: DeliveryTask, orderId?: string): Promise<void> {
  await request('delivery_tasks', {
    method: 'POST',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({
      id: task.id.match(/^[0-9a-f-]{36}$/i) ? task.id : undefined,
      order_id: orderId ?? null,
      order_code: task.orderCode,
      payout: task.payout,
      pickup_location: task.pickupLocation,
      drop_off_location: task.dropOffLocation,
      customer_name: task.customerName,
      customer_phone: task.customerPhone,
      items_summary: task.itemsSummary,
      status: task.status,
      estimated_distance: task.estimatedDistance,
    }),
  });
}

export async function updateDeliveryTask(taskId: string, status: DeliveryTask['status']): Promise<void> {
  await request('delivery_tasks', {
    method: 'PATCH',
    headers: { Prefer: 'return=minimal' },
    body: JSON.stringify({ status }),
  }, `?id=eq.${encodeURIComponent(taskId)}`);
}

export async function isBackendAvailable(): Promise<boolean> {
  try {
    await request('menu_items', {}, '?select=id&limit=1');
    return true;
  } catch {
    return false;
  }
}

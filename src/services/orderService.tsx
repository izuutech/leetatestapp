import { Order, OrderResponse } from '../types/order';

// Mock data with Nigerian phone numbers
const MOCK_ORDERS: Order[] = [
  {
    id: '1',
    customerName: 'John Doe',
    phone: '08012345678',
    quantity: '12.5kg',
    status: 'pending',
    createdAt: '2026-04-01T09:30:00Z',
  },
  {
    id: '2',
    customerName: 'Jane Smith',
    phone: '08098765432',
    quantity: '6kg',
    status: 'in_transit',
    createdAt: '2026-04-01T10:15:00Z',
  },
  {
    id: '3',
    customerName: 'Bob Johnson',
    phone: '08055555555',
    quantity: '12.5kg',
    status: 'delivered',
    createdAt: '2026-03-31T14:45:00Z',
  },
  {
    id: '4',
    customerName: 'Alice Brown',
    phone: '08044444444',
    quantity: '25kg',
    status: 'pending',
    createdAt: '2026-04-01T11:20:00Z',
  },
  {
    id: '5',
    customerName: 'Michael Okafor',
    phone: '08033333333',
    quantity: '50kg',
    status: 'in_transit',
    createdAt: '2026-04-01T08:45:00Z',
  },
  {
    id: '6',
    customerName: 'Sarah Adeyemi',
    phone: '08022222222',
    quantity: '12.5kg',
    status: 'pending',
    createdAt: '2026-04-01T12:00:00Z',
  },
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const orderService = {
  async fetchOrders(): Promise<OrderResponse> {
    try {
      await delay(800);

      // Simulate random error (5% chance)
      if (Math.random() < 0.05) {
        throw new Error('Network connection failed');
      }

      return {
        orders: MOCK_ORDERS,
        total: MOCK_ORDERS.length,
      };
    } catch (error) {
      throw new Error('Unable to fetch orders. Please check your connection.');
    }
  },

  async updateOrderStatus(
    orderId: string,
    status: Order['status'],
  ): Promise<Order> {
    try {
      await delay(500);

      const order = MOCK_ORDERS.find(o => o.id === orderId);
      if (!order) {
        throw new Error('Order not found');
      }

      // Simulate random error (3% chance)
      if (Math.random() < 0.03) {
        throw new Error('Failed to update order status');
      }

      const updatedOrder = { ...order, status };
      const index = MOCK_ORDERS.findIndex(o => o.id === orderId);
      if (index !== -1) {
        MOCK_ORDERS[index] = updatedOrder;
      }

      return updatedOrder;
    } catch (error) {
      throw new Error('Failed to update order status. Please try again.');
    }
  },
};

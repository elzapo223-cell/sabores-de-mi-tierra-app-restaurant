import type { Order, CartItem, DeliveryDetails } from '../../types/domain';
import { ordersService } from '../../services/orders';

/**
 * Simulación de API Gateway para la Página Pública de Clientes.
 * En un entorno real, esto haría peticiones HTTP a un backend separado.
 */
export const publicGateway = {
  /**
   * Crea un pedido desde la web de clientes.
   * Envía el pedido directamente a la cola de cocina del sistema interno.
   */
  createOrder: async (data: {
    items: CartItem[];
    totalAmount: number;
    deliveryDetails: DeliveryDetails;
  }): Promise<{ orderId: string; status: string }> => {
    // Simulación de validación y firma HMAC
    console.log('Validando pedido web...', data);

    const newOrder: Order = {
      id: `WEB-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: data.items,
      totalAmount: data.totalAmount,
      status: 'pending',
      deliveryDetails: data.deliveryDetails,
      channel: 'web',
      type: 'delivery',
      createdAt: new Date().toISOString(),
    };

    // Enviar al servicio de pedidos interno (simulando Webhook)
    await ordersService.saveOrder(newOrder);

    return {
      orderId: newOrder.id,
      status: 'confirmed',
    };
  },

  /**
   * Consulta el estado de un pedido para el cliente.
   */
  getOrderStatus: async (orderId: string): Promise<Order | null> => {
    const orders = await ordersService.getOrders();
    return orders.find(o => o.id === orderId) || null;
  }
};

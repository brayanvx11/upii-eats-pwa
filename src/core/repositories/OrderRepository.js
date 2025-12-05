/**
 * Interface for Order Repository
/**
 * Interface for Order Repository
 */
export class OrderRepository {
    async create(order) {
        throw new Error('Method not implemented');
    }

    async subscribeToActiveOrders(callback) {
        throw new Error('Method not implemented');
    }

    getUserOrders(userId, callback) {
        throw new Error('Method not implemented');
    }

    async updateStatus(orderId, status) {
        throw new Error('Method not implemented');
    }
}

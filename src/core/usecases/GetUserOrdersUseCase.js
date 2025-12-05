export class GetUserOrdersUseCase {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(userId, callback) {
        return this.orderRepository.getUserOrders(userId, callback);
    }
}

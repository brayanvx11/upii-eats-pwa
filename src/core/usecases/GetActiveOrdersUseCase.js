export class GetActiveOrdersUseCase {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(callback) {
        return this.orderRepository.subscribeToActiveOrders(callback);
    }
}

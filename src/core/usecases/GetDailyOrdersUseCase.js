export class GetDailyOrdersUseCase {
    constructor(orderRepository) {
        this.orderRepository = orderRepository;
    }

    execute(callback) {
        return this.orderRepository.subscribeToDailyOrders(callback);
    }
}

import { collection, addDoc, onSnapshot, query, where, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase.config';
import { OrderRepository } from '../../core/repositories/OrderRepository';

export class FirebaseOrderRepository extends OrderRepository {
    async create(order) {
        const orderData = {
            userId: order.userId,
            items: order.items,
            total: order.total,
            status: order.status,
            createdAt: order.createdAt,
            type: order.type,
            isPremium: order.isPremium || false,
            classroom: order.classroom || null
        };
        const docRef = await addDoc(collection(db, 'orders'), orderData);
        return docRef.id;
    }

    subscribeToActiveOrders(callback) {
        const q = query(
            collection(db, 'orders'),
            where('status', 'in', ['pending', 'preparing', 'ready'])
        );

        return onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                isPremium: doc.data().isPremium || false, // Normalize to false if undefined
                createdAt: doc.data().createdAt.toDate() // Convert Timestamp to Date
            }));

            // Sort: Premium first, then by time
            orders.sort((a, b) => {
                if (a.isPremium === b.isPremium) {
                    return a.createdAt - b.createdAt;
                }
                return a.isPremium ? -1 : 1;
            });

            callback(orders);
        });
    }

    subscribeToDailyOrders(callback) {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const q = query(
            collection(db, 'orders'),
            where('createdAt', '>=', startOfDay)
        );

        return onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                total: doc.data().total || 0
            }));
            callback(orders);
        });
    }

    getUserOrders(userId, callback) {
        const q = query(
            collection(db, 'orders'),
            where('userId', '==', userId)
        );

        return onSnapshot(q, (snapshot) => {
            const orders = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data(),
                isPremium: doc.data().isPremium || false,
                createdAt: doc.data().createdAt.toDate()
            }));

            // Sort by date descending (newest first)
            orders.sort((a, b) => b.createdAt - a.createdAt);

            callback(orders);
        });
    }

    async updateStatus(orderId, status) {
        const orderRef = doc(db, 'orders', orderId);
        await updateDoc(orderRef, { status });
    }
}

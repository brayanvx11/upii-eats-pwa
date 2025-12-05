import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/firebase.config';
import { Product } from '../../core/entities/Product';
import { ProductRepository } from '../../core/repositories/ProductRepository';

export class FirebaseProductRepository extends ProductRepository {
    async getAll() {
        const querySnapshot = await getDocs(collection(db, 'products'));
        return querySnapshot.docs.map(doc => {
            const data = doc.data();
            return new Product(
                doc.id,
                data.name,
                data.description,
                data.price,
                data.imageUrl,
                data.category,
                data.isAvailable
            );
        });
    }

    async getById(id) {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            return new Product(
                docSnap.id,
                data.name,
                data.description,
                data.price,
                data.imageUrl,
                data.category,
                data.isAvailable
            );
        } else {
            return null;
        }
    }
}

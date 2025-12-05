import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase/firebase.config';
import { User } from '../../core/entities/User';
import { AuthRepository } from '../../core/repositories/AuthRepository';

export class FirebaseAuthRepository extends AuthRepository {
    async login(email, password) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        return this._getUserProfile(firebaseUser.uid);
    }

    async register(email, password, name, role = 'student') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;

        const newUser = new User(firebaseUser.uid, email, name, role);

        // Save extra details to Firestore
        await setDoc(doc(db, 'users', firebaseUser.uid), {
            name: newUser.name,
            email: newUser.email,
            role: newUser.role,
            isPremium: newUser.isPremium
        });

        return newUser;
    }

    async logout() {
        await signOut(auth);
    }

    async getCurrentUser() {
        return new Promise((resolve) => {
            const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
                unsubscribe();
                if (firebaseUser) {
                    const user = await this._getUserProfile(firebaseUser.uid);
                    resolve(user);
                } else {
                    resolve(null);
                }
            });
        });
    }

    async _getUserProfile(uid) {
        const docRef = doc(db, 'users', uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const data = docSnap.data();
            return new User(uid, data.email, data.name, data.role, data.isPremium);
        } else {
            // Fallback if no firestore profile exists
            return new User(uid, auth.currentUser?.email || '', 'Unknown');
        }
    }

    async updateProfile(userId, data) {
        const userRef = doc(db, 'users', userId);
        await updateDoc(userRef, data);
    }
}

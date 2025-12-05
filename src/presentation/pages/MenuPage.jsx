import { useState, useEffect } from 'react';
import { FirebaseProductRepository } from '../../infrastructure/repositories/FirebaseProductRepository';
import { GetProductsUseCase } from '../../core/usecases/GetProductsUseCase';
import ProductCard from '../components/ProductCard';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { doc, setDoc, collection } from 'firebase/firestore';
import { db } from '../../infrastructure/firebase/firebase.config';

export default function MenuPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { cartItems } = useCart();

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        const repo = new FirebaseProductRepository();
        const useCase = new GetProductsUseCase(repo);
        const data = await useCase.execute();
        setProducts(data);
        setLoading(false);
    };

    // Temporary function to seed data
    const seedData = async () => {
        const sampleProducts = [
            {
                name: "Tacos de Pastor",
                description: "Orden de 5 tacos con piña, cilantro y cebolla.",
                price: 65,
                category: "Comida",
                imageUrl: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=500&q=60",
                isAvailable: true
            },
            {
                name: "Refresco de Cola",
                description: "Lata de 355ml bien fría.",
                price: 20,
                category: "Bebidas",
                imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=60",
                isAvailable: true
            },
            {
                name: "Torta de Milanesa",
                description: "Con aguacate, frijoles, queso y jitomate.",
                price: 55,
                category: "Comida",
                imageUrl: "https://images.unsplash.com/photo-1619860860774-1e2e1737e3a9?auto=format&fit=crop&w=500&q=60",
                isAvailable: true
            },
            {
                name: "Agua de Horchata",
                description: "Vaso de 1 litro, receta casera.",
                price: 25,
                category: "Bebidas",
                imageUrl: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=500&q=60",
                isAvailable: true
            }
        ];

        for (const p of sampleProducts) {
            const newDocRef = doc(collection(db, "products"));
            await setDoc(newDocRef, p);
        }
        loadProducts();
        console.log("Productos agregados!");
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900">Menú UPII-Eats</h1>
                    <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600">
                        <ShoppingCart size={24} />
                        {cartItems.length > 0 && (
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Seed Button (Dev only) */}
                {products.length === 0 && !loading && (
                    <div className="text-center py-10">
                        <p className="text-gray-500 mb-4">No hay productos en el menú.</p>
                        <button
                            onClick={seedData}
                            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                        >
                            Cargar Productos de Prueba
                        </button>
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

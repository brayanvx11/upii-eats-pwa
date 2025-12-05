import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, UtensilsCrossed, ShoppingCart, User, Clock, LayoutDashboard, BarChart2, LogOut } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    if (!user) return null;

    const isActive = (path) => location.pathname === path;

    const NavLink = ({ to, icon: Icon, children }) => (
        <Link
            to={to}
            onClick={() => setIsOpen(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isActive(to)
                    ? 'bg-blue-50 text-blue-600 font-bold'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
        >
            <Icon size={20} />
            <span>{children}</span>
        </Link>
    );

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-blue-600">
                            <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                                <UtensilsCrossed size={24} />
                            </div>
                            UPII-Eats
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-4">
                        {user.role === 'kitchen' ? (
                            <>
                                <NavLink to="/kitchen" icon={LayoutDashboard}>Tablero</NavLink>
                                <NavLink to="/kitchen/stats" icon={BarChart2}>Estadísticas</NavLink>
                            </>
                        ) : (
                            <>
                                <NavLink to="/menu" icon={UtensilsCrossed}>Menú</NavLink>
                                <NavLink to="/cart" icon={ShoppingCart}>Carrito</NavLink>
                                <NavLink to="/orders" icon={Clock}>Mis Pedidos</NavLink>
                                <NavLink to="/profile" icon={User}>Perfil</NavLink>
                            </>
                        )}
                        <div className="h-6 w-px bg-gray-200 mx-2"></div>
                        <button
                            onClick={logout}
                            className="flex items-center gap-2 text-red-500 hover:text-red-700 font-medium px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                        >
                            <LogOut size={20} />
                            <span className="hidden lg:inline">Salir</span>
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-4 space-y-2">
                        {user.role === 'kitchen' ? (
                            <>
                                <NavLink to="/kitchen" icon={LayoutDashboard}>Tablero</NavLink>
                                <NavLink to="/kitchen/stats" icon={BarChart2}>Estadísticas</NavLink>
                            </>
                        ) : (
                            <>
                                <NavLink to="/menu" icon={UtensilsCrossed}>Menú</NavLink>
                                <NavLink to="/cart" icon={ShoppingCart}>Carrito</NavLink>
                                <NavLink to="/orders" icon={Clock}>Mis Pedidos</NavLink>
                                <NavLink to="/profile" icon={User}>Perfil</NavLink>
                            </>
                        )}
                        <div className="border-t border-gray-100 my-2 pt-2">
                            <button
                                onClick={logout}
                                className="w-full flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg"
                            >
                                <LogOut size={20} />
                                <span>Cerrar Sesión</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}

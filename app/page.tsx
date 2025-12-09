'use client';
import React, { useState, useEffect, useRef } from 'react';
// Importando iconos de Lucide react 
import { 
  ShoppingCart, 
  User, 
  Menu, 
  X, 
  Zap, 
  Instagram, 
  Facebook, 
  Twitter, 
  Trash2, 
  Plus, 
  Minus,
  Dumbbell,
  CheckCircle,
  Trophy,
  Star
} from 'lucide-react';

// Definiendo los tipos de typescript

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
}

interface CartItem extends Product {
  qty: number;
}

interface UserProfile {
  name: string;
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/* Declarando los productos de la página */
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Mancuernas Hexagonales Pro",
    price: 299,
    category: "Pesos Libres",
    image: "https://images.unsplash.com/photo-1638536532686-d610adfc8e5c?auto=format&fit=crop&q=80&w=500",
    description: "Kit de mancuernas de de 2, 4, 6, 8 y 10 kilogramos."
  },
  {
    id: 2,
    name: "Barra Olímpica 20kg",
    price: 399,
    category: "Barras",
    image: "https://images.unsplash.com/photo-1563387061879-ba036b025216?q=80&w=2073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500",
    description: "Acero de alta resistencia, rodamientos de aguja para levantamiento."
  },
  {
    id: 3,
    name: "Rack de barra",
    price: 949,
    category: "Racks",
    image: "https://images.unsplash.com/photo-1596357395217-80de13130e92?auto=format&fit=crop&q=80&w=500",
    description: "Jaula completa para barra olímpica y barra de dominadas."
  },
  {
    id: 4,
    name: "Discos Bumper (Par 20kg)",
    price: 199,
    category: "Discos",
    image: "https://images.unsplash.com/photo-1711234247732-d9b008a3b072?q=80&w=671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500",
    description: "Resistentes e ideales para levantamiento olímpico. Rebote bajo."
  },
  {
    id: 5,
    name: "Banco Ajustable 3.0",
    price: 449,
    category: "Bancos",
    image: "https://images.unsplash.com/photo-1590238869212-fa571657c127?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500",
    description: "7 posiciones de respaldo y 3 de asiento. Soporta hasta 450kg."
  },
  {
    id: 6,
    name: "Máquina Smith 2.0",
    price: 1800,
    category: "Racks",
    image: "https://plus.unsplash.com/premium_photo-1670505061070-2664ed450cda?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500",
    description: "Acero fundido en una sola pieza, base plana para estabilidad."
  }
];

// Creación del logo de la marca 
const Logo: React.FC = () => (
  <div className="flex items-center gap-1 font-black text-2xl tracking-tighter select-none">
    <span className="text-white text-3xl">H</span>
    <Zap className="w-8 h-8 text-red-600 fill-red-600 animate-pulse" />
    <span className="text-red-600 text-3xl">W</span>
  </div>
);

const Button: React.FC<ButtonProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyle = "px-6 py-2 rounded font-bold transition-all duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-red-600 hover:bg-red-700 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]",
    secondary: "bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700",
    outline: "bg-transparent border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

// Animación de compra completada
const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/95 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative flex flex-col items-center text-center p-8 max-w-lg w-full">
        
        {/* Confetti/Sparks Effects (Pure CSS/Tailwind simulation) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i}
              className="absolute w-2 h-2 bg-red-600 rounded-full animate-ping"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${i * 18}deg) translate(${100 + Math.random() * 200}px)`,
                animationDelay: `${Math.random() * 0.5}s`,
                opacity: 0
              }}
            />
          ))}
          {[...Array(15)].map((_, i) => (
            <div 
              key={`star-${i}`}
              className="absolute text-yellow-500 animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDuration: `${1 + Math.random()}s`
              }}
            >
              <Star size={10 + Math.random() * 10} fill="currentColor" />
            </div>
          ))}
        </div>

        {/* Main Icon Animation */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-red-600 blur-[60px] opacity-40 rounded-full animate-pulse"></div>
          <div className="relative bg-gradient-to-br from-neutral-800 to-neutral-900 border-4 border-red-600 p-8 rounded-full shadow-[0_0_50px_rgba(220,38,38,0.6)] animate-bounce-short">
            <Trophy className="w-24 h-24 text-white drop-shadow-lg" strokeWidth={1.5} />
            <div className="absolute -bottom-2 -right-2 bg-yellow-500 text-black p-2 rounded-full border-4 border-neutral-900">
              <CheckCircle className="w-8 h-8" fill="white" stroke="currentColor" />
            </div>
          </div>
        </div>

        {/* Text Animation */}
        <h2 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-4 animate-slide-up">
          ¡Orden <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Confirmada!</span>
        </h2>
        
        <p className="text-neutral-400 text-lg mb-8 max-w-sm mx-auto animate-slide-up delay-100">
          Tu equipamiento está siendo preparado para el combate. Te enviamos un correo con los detalles.
        </p>

        <div className="flex flex-col w-full gap-3 animate-slide-up delay-200">
          <Button onClick={onClose} className="w-full py-4 text-xl">
            VOLVER A LA TIENDA
          </Button>
          <p className="text-xs text-neutral-600 font-mono mt-4">ID DE PEDIDO: #HW-{Math.floor(Math.random() * 10000)}</p>
        </div>
      </div>

      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .animate-bounce-short {
          animation: bounce-short 1s infinite;
        }
        .animate-slide-up {
          animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
          transform: translateY(20px);
        }
        @keyframes slideUp {
          to { opacity: 1; transform: translateY(0); }
        }
        .delay-100 { animation-delay: 100ms; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>
    </div>
  );
};

// Se especifica que es un componente funcional de React (React.FC)
const HeavyWeightApp: React.FC = () => {
  // Inicializando los estados de las aplicaciones
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isLoginOpen, setIsLoginOpen] = useState<boolean>(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState<boolean>(false);
  const [user, setUser] = useState<UserProfile | null>(null); 
  const [cart, setCart] = useState<CartItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Lógica de compra, si no has iniciado sesión te redirige al login
  const handleCheckout = (): void => {
    if (!user) {
      setIsCartOpen(false);
      setTimeout(() => setIsLoginOpen(true), 200); 
    } else {
      // Cuando ya has iniciado sesión
      setIsCartOpen(false);
      setIsSuccessOpen(true); // Abrir animación
      setCart([]); // Vaciar carrito
    }
  };

  // Lógica del carrito de compras
  const addToCart = (product: Product): void => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  // Lógica para quitar un producto del carrito
  const removeFromCart = (id: number): void => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQty = (id: number, delta: 1 | -1): void => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const cartTotal: number = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
  const cartCount: number = cart.reduce((acc, item) => acc + item.qty, 0);

  // --- LÓGICA DE LOGIN MOCK ---
  const handleLogin = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    setUser({ name: name || 'Atleta' });
    setIsLoginOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-red-600 selection:text-white">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-40 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          
          {/* Mobile Menu Button */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu />
          </button>

          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity">
            <Logo />
            <span className="text-[10px] tracking-[0.3em] text-neutral-400 block text-center mt-[-5px]">HEAVY WEIGHT</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8 font-medium text-sm uppercase tracking-wide">
            <a href="#" className="hover:text-red-500 transition-colors">Inicio</a>
            <a href="#productos" className="hover:text-red-500 transition-colors">Equipamiento</a>
            <a href="#" className="hover:text-red-500 transition-colors">Contacto</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            
            <div className="relative">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative hover:text-red-500 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {user ? (
              <div className="flex items-center gap-2 bg-neutral-800 py-1 px-3 rounded-full border border-neutral-700">
                <User className="w-4 h-4 text-red-500" />
                <span className="text-sm font-bold truncate max-w-[100px]">{user.name}</span>
              </div>
            ) : (
              <Button variant="primary" className="hidden md:flex !py-1 !px-4 !text-sm" onClick={() => setIsLoginOpen(true)}>
                ACCEDER
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-neutral-900 border-b border-neutral-800 p-4 space-y-4">
            <a href="#" className="block py-2 hover:text-red-500">Inicio</a>
            <a href="#productos" className="block py-2 hover:text-red-500">Equipamiento</a>
            <button 
              className="w-full text-left py-2 text-red-500 font-bold"
              onClick={() => { setIsLoginOpen(true); setMobileMenuOpen(false); }}
            >
              INICIAR SESIÓN
            </button>
          </div>
        )}
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1920" 
            alt="Gimnasio de fondo" 
            className="w-full h-full object-cover opacity-40 grayscale"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/50"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl animate-fade-in-up">
            <div className="flex items-center gap-2 text-red-500 font-bold tracking-wider mb-4">
              <Zap className="fill-current w-5 h-5" />
              <span>EQUIPAMIENTO PROFESIONAL</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[0.9] mb-6">
              ENTRENA <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">PESADO</span><br />
              VIVE <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">FUERTE</span>
            </h1>
            <p className="text-lg text-neutral-400 mb-8 max-w-lg">
              Construye el gimnasio de tus sueños con maquinaria de grado industrial diseñada para soportar tus límites.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="!py-3 !px-8 text-lg" onClick={() => document.getElementById('productos')?.scrollIntoView({behavior: 'smooth'})}>
                VER CATÁLOGO
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- BENEFICIOS (Barra Roja) --- */}
      <div className="bg-red-700 py-4">
        <div className="container mx-auto px-4 flex flex-wrap justify-between gap-4 text-center">
          <div className="flex items-center justify-center gap-2 w-full md:w-auto font-bold text-white/90">
            <Dumbbell className="w-5 h-5" /> Calidad Industrial
          </div>
          <div className="flex items-center justify-center gap-2 w-full md:w-auto font-bold text-white/90">
            <CheckCircle className="w-5 h-5" /> Garantía de por Vida
          </div>
          <div className="flex items-center justify-center gap-2 w-full md:w-auto font-bold text-white/90">
            <Zap className="w-5 h-5" /> Envíos Rápidos
          </div>
        </div>
      </div>

      {/* --- PRODUCTOS --- */}
      <main id="productos" className="container mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-neutral-800 pb-4">
          <div>
            <h2 className="text-3xl font-black text-white italic uppercase">Nuestra Selección</h2>
            <p className="text-neutral-500 mt-2">Equipamiento forjado para la intensidad.</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <button className="px-4 py-1 rounded-full bg-red-600 text-white text-sm font-bold">Todo</button>
            <button className="px-4 py-1 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-sm font-bold transition">Barras</button>
            <button className="px-4 py-1 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-sm font-bold transition">Discos</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-red-600/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.1)]">
              <div className="relative h-64 overflow-hidden bg-white">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded backdrop-blur-sm">
                  {product.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">{product.name}</h3>
                  <span className="text-red-500 font-black text-lg">${product.price}</span>
                </div>
                <p className="text-sm text-neutral-500 mb-6 h-10 line-clamp-2">{product.description}</p>
                
                <div className="flex gap-2">
                  <Button 
                    onClick={() => addToCart(product)}
                    className="flex-1 !rounded-lg"
                  >
                    AGREGAR
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer de la página */}
      <footer className="bg-neutral-900 border-t border-neutral-800 pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Logo />
              <p className="mt-4 text-neutral-500 text-sm">
                Ayudando a los gimnasios más fuertes de méxico.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Tienda</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li><a href="#" className="hover:text-red-500 transition">Mancuernas</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Barras Olímpicas</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Racks y Jaulas</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Suelo de Caucho</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Soporte</h4>
              <ul className="space-y-2 text-sm text-neutral-400">
                <li><a href="#" className="hover:text-red-500 transition">Envíos y Devoluciones</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Garantía</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Contacto</a></li>
                <li><a href="#" className="hover:text-red-500 transition">Términos del Servicio</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4 uppercase tracking-wider">Síguenos</h4>
              <div className="flex gap-4">
                <a href="#" className="bg-neutral-800 p-2 rounded-full hover:bg-red-600 hover:text-white transition-all"><Instagram size={20} /></a>
                <a href="#" className="bg-neutral-800 p-2 rounded-full hover:bg-red-600 hover:text-white transition-all"><Facebook size={20} /></a>
                <a href="#" className="bg-neutral-800 p-2 rounded-full hover:bg-red-600 hover:text-white transition-all"><Twitter size={20} /></a>
              </div>
              <div className="mt-6">
                <h5 className="text-xs text-neutral-500 mb-2 font-bold uppercase">Newsletter</h5>
                <div className="flex">
                  <input type="email" placeholder="Tu email" className="bg-neutral-800 text-white text-sm px-3 py-2 rounded-l outline-none focus:ring-1 focus:ring-red-600 w-full" />
                  <button className="bg-red-600 hover:bg-red-700 text-white px-3 rounded-r"><Zap size={16} /></button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-neutral-800 pt-8 text-center text-xs text-neutral-600">
            <p>&copy; 2024 HEAVY WEIGHT INC. Todos los derechos reservados. Entrena Pesado.</p>
          </div>
        </div>
      </footer>

      {/* --- CART DRAWER (MODAL) --- */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-neutral-900 h-full shadow-2xl flex flex-col border-l border-neutral-800 transform transition-transform duration-300 ease-out">
            
            <div className="p-6 border-b border-neutral-800 flex justify-between items-center bg-neutral-900 z-10">
              <div className="flex items-center gap-2">
                <ShoppingCart className="text-red-500" />
                <h2 className="text-xl font-bold text-white uppercase italic">Tu Arsenal</h2>
              </div>
              <button onClick={() => setIsCartOpen(false)} className="text-neutral-500 hover:text-white transition">
                <X />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-neutral-500 space-y-4">
                  <Dumbbell className="w-16 h-16 opacity-20" />
                  <p>Tu carrito está vacío.</p>
                  <Button variant="outline" onClick={() => setIsCartOpen(false)}>IR A COMPRAR</Button>
                </div>
              ) : (
                cart.map(item => (
                  <div key={item.id} className="flex gap-4 bg-neutral-800/50 p-3 rounded-lg border border-neutral-800">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded bg-white" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-white text-sm">{item.name}</h4>
                        <p className="text-red-500 text-sm font-mono">${item.price}</p>
                      </div>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center gap-3 bg-neutral-900 rounded px-2 py-1">
                          <button onClick={() => updateQty(item.id, -1)} className="hover:text-red-500"><Minus size={14} /></button>
                          <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
                          <button onClick={() => updateQty(item.id, 1)} className="hover:text-red-500"><Plus size={14} /></button>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-neutral-500 hover:text-red-600 transition">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-neutral-800 bg-neutral-900">
                <div className="flex justify-between items-center mb-4 text-lg font-bold">
                  <span className="text-neutral-400">Total</span>
                  <span className="text-white">${cartTotal.toLocaleString()} MXN</span>
                </div>
                <Button onClick={handleCheckout} className="w-full py-4 text-lg animate-pulse">
                  {user ? "FINALIZAR COMPRA" : "INICIAR SESIÓN PARA COMPRAR"}
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* --- LOGIN MODAL --- */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setIsLoginOpen(false)}></div>
          <div className="relative w-full max-w-sm bg-neutral-900 p-8 rounded-2xl border border-neutral-800 shadow-[0_0_50px_rgba(220,38,38,0.2)]">
            <button onClick={() => setIsLoginOpen(false)} className="absolute top-4 right-4 text-neutral-500 hover:text-white">
              <X size={20} />
            </button>
            
            <div className="text-center mb-8">
              <div className="inline-block mb-2 transform scale-75 origin-center">
                <Logo />
              </div>
              <h2 className="text-2xl font-bold text-white uppercase italic">Bienvenido</h2>
              <p className="text-neutral-500 text-sm">Ingresa a tu cuenta para gestionar pedidos.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Usuario</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 text-neutral-500 w-5 h-5" />
                  <input 
                    name="name" 
                    type="text" 
                    placeholder="Tu Nombre" 
                    required
                    className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg py-2 pl-10 pr-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Contraseña</label>
                <div className="relative">
                  <Zap className="absolute left-3 top-2.5 text-neutral-500 w-5 h-5" />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg py-2 pl-10 pr-4 focus:border-red-600 focus:ring-1 focus:ring-red-600 outline-none transition" 
                  />
                </div>
              </div>
              <Button type="submit" className="w-full mt-4">ENTRAR</Button>
            </form>
            
            <p className="text-center mt-6 text-xs text-neutral-600">
              ¿No tienes cuenta? <a href="#" className="text-red-500 hover:underline">Regístrate aquí</a>
            </p>
          </div>
        </div>
      )}
      
      {/* --- SUCCESS ANIMATION MODAL --- */}
      <SuccessModal isOpen={isSuccessOpen} onClose={() => setIsSuccessOpen(false)} />

    </div>
  );
}

export default HeavyWeightApp;
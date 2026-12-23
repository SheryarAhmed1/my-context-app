import React, { createContext, useContext, useReducer } from 'react';

const items = createContext();

const productsList = [
    {
        id: 1,
        category: 'Accessories',
        img: 'https://png.pngtree.com/png-clipart/20250501/original/pngtree-a-black-and-gold-rolex-watch-png-image_20925413.png',
        name: 'Classic Minimal Watch',
        description: 'Water-resistant with stain less steel strap watch for weeding.',
        price: 10000,
    },
    {
        id: 2,
        category: 'Accessories',
        img: 'https://png.pngtree.com/png-vector/20230906/ourmid/pngtree-wristwatch-analog-classic-brown-leather-strap-watch-png-image_10001801.png',
        name: 'Classic Watch',
        description: 'Water-resistant leather strap watch for special events.',
        price: 9000,
    },
    {
        id: 3,
        category: 'Accessories',
        img: 'https://static.vecteezy.com/system/resources/thumbnails/053/347/387/small/smart-watch-isolated-on-transparent-background-png.png',
        name: 'Smart Watch',
        description: 'Water-resistant watch for daily wear.',
        price: 12000,
    },
];

function cartReducer(state, action) {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const existingItem = state.find((item) => item.id === action.payload.id);
            if (existingItem) {
                return state.map((item) =>
                    item.id === action.payload.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...state, { ...action.payload, quantity: 1 }];
        }
        case 'INCREASE_QTY':
            return state.map((product) =>
                product.id === action.payload
                    ? { ...product, quantity: product.quantity + 1 }
                    : product
            );
        case 'DECREASE_QTY':
            return state.map((product) =>
                product.id === action.payload
                    ? { ...product, quantity: Math.max(1, product.quantity - 1) }
                    : product
            );
        case 'REMOVE_PRODUCT':
            return state.filter((product) => product.id !== action.payload);
        case 'CLEAR_CART':
            return [];
        default:
            return state;
    }
}

const Products = () => {

    const [cart, dispatch] = useReducer(cartReducer, []);

    //   total calculate logic
    const total = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    return (
        <div className="flex flex-col lg:flex-row gap-6 p-4 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 w-full lg:w-3/4">
                {productsList.map((product) => (
                    <div
                        key={product.id}
                        className="flex flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md"
                    >
                        <div>
                            {/* product img */}
                            <div className="aspect-square overflow-hidden bg-gray-100">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="h-full w-full object-contain p-4 transition duration-300 hover:scale-105"
                                />
                            </div>
                            {/* product info */}
                            <div className="p-4">
                                <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                                    {product.category}
                                </span>
                                <h3 className="mt-1 text-lg font-semibold text-gray-900">
                                    {product.name}
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    {product.description}
                                </p>
                            </div>
                        </div>

                        {/* product price */}
                        <div className="p-4 pt-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-lg font-bold text-gray-900">
                                    Rs. {product.price.toLocaleString()} 
                                </span>
                            </div>

                            <button
                                onClick={() =>
                                    dispatch({ type: 'ADD_TO_CART', payload: product })
                                }
                                type="button"
                                className="mt-3 w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-700 active:scale-95 cursor-pointer"
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* 3. Shopping Cart */}
            <div className="sticky top-6 self-start rounded-xl bg-slate-200/80 p-5 shadow-sm w-full lg:w-1/4">
                <h1 className="mb-4 text-xl font-bold text-gray-900">Shopping Cart</h1>

                {cart.length === 0 ? (
                    <p className="text-sm text-gray-500">Your cart is empty.</p>
                ) : (
                    <div className="space-y-4">
                        {cart.map((product) => (
                            <div
                                key={product.id}
                                className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-3"
                            >
                                <div>
                                    <h2 className="font-semibold text-gray-800">{product.name}</h2>
                                    <p className="text-sm text-gray-600">
                                        Rs. {product.price.toLocaleString()}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() =>
                                            dispatch({ type: 'DECREASE_QTY', payload: product.id })
                                        }
                                        className="rounded bg-white px-2 py-0.5 text-sm font-bold shadow-xs hover:bg-gray-100 cursor-pointer"
                                    >
                                        -
                                    </button>
                                    <span className="text-sm font-medium">{product.quantity}</span>
                                    <button
                                        onClick={() =>
                                            dispatch({ type: 'INCREASE_QTY', payload: product.id })
                                        }
                                        className="rounded bg-white px-2 py-0.5 text-sm font-bold shadow-xs hover:bg-gray-100 cursor-pointer"
                                    >
                                        +
                                    </button>
                                    <button
                                        onClick={() =>
                                            dispatch({ type: 'REMOVE_PRODUCT', payload: product.id })
                                        }
                                        className="ml-1 text-xs font-medium text-red-600 hover:underline cursor-pointer"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                <div className="mt-6 border-t border-slate-300 pt-4">
                    <h2 className="text-lg font-bold text-gray-900">
                        Total: Rs. {total.toLocaleString()}
                    </h2>
                    {cart.length > 0 && (
                        <button
                            onClick={() => dispatch({ type: 'CLEAR_CART' })}
                            className="mt-3 w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 cursor-pointer"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

//  <CityContext value={{ location, changeLocation }}>
//             {children}
//         </CityContext>
export default Products;

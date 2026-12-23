import React, { useReducer } from 'react';

const initialState = [
    { id: 1, name: 'Apple', price: 300, quantity: 1 },
    { id: 2, name: 'Milk', price: 200, quantity: 1 },
];

function cartReducer(state, action) {
    switch (action.type) {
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

const CartContext = () => {
    const [cart, dispatch] = useReducer(cartReducer, initialState);

    const total = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    return (
        <div className="sticky top-6 rounded-xl bg-slate-200/80 p-5 shadow-sm w-full lg:w-1/4">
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
                                <p className="text-sm text-gray-600">Rs. {product.price}</p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'DECREASE_QTY', payload: product.id })
                                    }
                                    className="rounded bg-white px-2 py-0.5 text-sm font-bold shadow-xs hover:bg-gray-100"
                                >
                                    -
                                </button>
                                <span className="text-sm font-medium">{product.quantity}</span>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'INCREASE_QTY', payload: product.id })
                                    }
                                    className="rounded bg-white px-2 py-0.5 text-sm font-bold shadow-xs hover:bg-gray-100"
                                >
                                    +
                                </button>
                                <button
                                    onClick={() =>
                                        dispatch({ type: 'REMOVE_PRODUCT', payload: product.id })
                                    }
                                    className="ml-1 text-xs font-medium text-red-600 hover:underline"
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
                <button
                    onClick={() => dispatch({ type: 'CLEAR_CART' })}
                    className="mt-3 w-full rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                    Clear Cart
                </button>
            </div>
        </div>
    );
};

export default CartContext;

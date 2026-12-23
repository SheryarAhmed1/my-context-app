import React from 'react'
import { useReducer } from 'react';

function reducerCounter(state, action) {
    switch (action.type) {
        case 'ADD':
            return state + action.payload

        case 'SUBTRACT':
            return Math.max(0, state - action.payload);

        case 'PLUS_FIVE':
            return state + 5

        case 'RESET':
            return 0

        default: return state
    }
}


const CartContext = () => {
    const [count, dispatch] = useReducer(reducerCounter, 0)
    return (
        <div className='bg-slate-900/50 p-8 m-8 rounded w-1/2'>
            <h2 className='text-center font-sans font-bold text-3xl text-white'>useReducer</h2>
            <h1 className='p-2'>{count}</h1>
            <div className=' flex gap-6'>

                <button
                    className='bg-blue-500 px-4 py-1 rounded font-bold text-white active:scale-95 cursor-pointer'
                    onClick={() => dispatch({ type: 'ADD', payload: 1 })}>+</button>
                <button
                    className='bg-red-500 px-4 py-1 rounded font-bold text-white active:scale-95 cursor-pointer'
                    onClick={() => dispatch({ type: 'SUBTRACT', payload: 1 })}>-</button>
                <button
                    className='bg-green-500 px-4 py-1 rounded font-bold text-white active:scale-95 cursor-pointer'
                    onClick={() => dispatch({ type: 'PLUS_FIVE' })}>+5</button>
                <button
                    className='bg-black px-4 py-1 rounded font-bold text-white active:scale-95 cursor-pointer'
                    onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
            </div>
        </div>
    )
}

export default CartContext

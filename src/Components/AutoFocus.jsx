import React, { useRef, useState } from 'react'


const AutoFocus = () => {
    const inputRef = useRef(null)
    const [count, setCount] = useState(0);
    const clicks = useRef(0);

    function handleClicks() {
        setCount(prev => prev + 1)
        clicks.current++;
        console.log(clicks.current)
    }

    function focusInput() {
        inputRef.current.focus();
    }

    function clearInput() {
        inputRef.current.value = ''
    }
    return (
        <div className="flex items-center justify-center p-8">
            <div className="flex w-full max-w-md items-center gap-2">
                <h1>{count}</h1>
                <div><button onClick={handleClicks} className='bg-green-500 rounded px-2 py-1 text-white font-bold active:scale-95'>Click</button></div>
                <div className="relative flex-1">
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Type something..."
                        className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-3.5 pr-14 text-sm text-gray-900 shadow-xs transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <button
                        type="button"
                        onClick={clearInput}
                        className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded px-2 py-0.5 text-xs font-medium text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                        Clear
                    </button>
                </div>

                <button
                    type="button"
                    onClick={focusInput}
                    className="cursor-pointer whitespace-nowrap rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-700 active:scale-95"
                >
                    Focus Input
                </button>
            </div>
        </div>


    )
}

export default AutoFocus

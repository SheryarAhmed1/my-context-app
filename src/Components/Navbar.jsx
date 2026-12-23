import { useTheme } from './ThemeContext';
import {ShoppingCart} from 'lucide-react';
// import { items } from './Products';

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    // const num = useContext(items)
    
    return (
        <nav className={`py-3 px-12 flex justify-between list-none items-center transition duration-400 ${theme === 'Light' ? 'bg-slate-200 text-black' : 'bg-slate-800 text-white'}`}>
            <div>
                <li className='font-bold'>
                    React <span className='text-xs font-normal pt-2'>JS</span>
                </li>
            </div>
            <div className='flex gap-5 items-center'>
                <li>Home</li>
                <li>About</li>
                <li>Contact</li>
                <li>Theme : {theme}</li>
                <button
                    onClick={toggleTheme}
                    className='bg-blue-500 px-3 py-1 font-bold text-white rounded cursor-pointer active:scale-95'>
                    Toggle Theme
                </button>
                <div className='flex'><sub><ShoppingCart /></sub> <sup> 0</sup></div>
            </div>
        </nav>
    );
};

export default Navbar;

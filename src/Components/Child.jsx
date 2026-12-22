import GrandChild from './GrandChild'

const Child = () => {
    return (
        <div>
            <div className='bg-slate-600/35 mx-auto w-96 text-center h-72 rounded-2xl p-10'>
                <h2 className='font-bold'>I am Child Component</h2>        
                <GrandChild />
            </div>
        </div>
    )
}

export default Child
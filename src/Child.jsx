import GrandChild from './GrandChild'

const Child = () => {
    return (
        <div>
            <div>
                <h2>I am Child Component</h2>
                <GrandChild />
            </div>
        </div>
    )
}

export default Child
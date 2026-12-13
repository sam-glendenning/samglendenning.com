import { Link } from 'react-router'
import { pageMeta } from '../meta'

export const meta = () => pageMeta({ path: '/' })

const Home = () => {
    return (
        <>
            <h1>Hello, World!</h1>
            <ul>
                <li>
                    <Link to="/about">About</Link>
                </li>
                <li>
                    <Link to="/terms">Terms</Link>
                </li>
            </ul>
        </>
    )
}

export default Home
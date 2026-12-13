import { pageMeta } from '../meta'

export const meta = () => pageMeta({ title: 'Terms and Conditions', path: '/terms' })

const Terms = () => (
    <>
        <h1>Terms and Conditions</h1>
        <ol>
            <li>Be nice!</li>
        </ol>
    </>
)

export default Terms
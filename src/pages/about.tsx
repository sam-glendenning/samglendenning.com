import { pageMeta } from '../meta';

export const meta = () => pageMeta({ title: 'About', path: '/about' });

const About = () => (
  <>
    <h1>About page</h1>
    <p>Some example details</p>
  </>
);

export default About
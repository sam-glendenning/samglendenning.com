import type { Route } from './+types/about';

export const loader = async () => ({
  title: 'About page',
  description: 'Some example detail'
});

const About = ({ loaderData }: Route.ComponentProps) => (
  <>
    <h1>{loaderData.title}</h1>
    <p>{loaderData.description}</p>
  </>
);

export default About
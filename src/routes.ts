import { type RouteConfig, route, index} from '@react-router/dev/routes'

export default [
    index('./pages/home.tsx'),
    route('/about', './pages/about.tsx'),
    route('/terms', './pages/terms.tsx'),
    route('*', './pages/notFound.tsx')
] satisfies RouteConfig;

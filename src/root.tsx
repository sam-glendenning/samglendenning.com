import type { ReactNode } from 'react'
import { 
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration
} from 'react-router';
import { pageMeta } from './meta';

export const meta = () => pageMeta();

export const Layout = ({ children }: { children: ReactNode }) => (
    <html lang="en">
        <head>
            <meta charSet="UTF-8" />
            <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <Meta />
            <Links />
        </head>
        <body>
            {children}
            <ScrollRestoration />
            <Scripts />
        </body>
    </html>
);

const Root = () => (
    <Outlet />
);

export default Root;

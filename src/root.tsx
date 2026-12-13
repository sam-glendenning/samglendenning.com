import type { ReactNode } from 'react'
import {
    isRouteErrorResponse,
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration
} from 'react-router';
import type { Route } from './+types/root';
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

export const ErrorBoundary = ({ error }: Route.ErrorBoundaryProps) => (
    isRouteErrorResponse(error) ? (
        <h1>{error.status} {error.statusText}</h1>
    ) : (
        <>
            <h1>Something went wrong</h1>
            {import.meta.env.DEV && error instanceof Error && <pre>{error.stack}</pre>}
        </>
    )
);

const Root = () => (
    <Outlet />
);

export default Root;

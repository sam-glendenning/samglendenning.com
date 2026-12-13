import type { ReactNode } from 'react'
import { 
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration
} from 'react-router';

export const Layout = ({ children }: { children: ReactNode }) => (
    <html lang="en">
        <head>
            <meta charSet="UTF-8" />
            <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
            <link rel="canonical" href="https://samglendenning.com/" />
            <meta
                name="viewport"
                content="width=device-width, initial-scale=1.0"
            />
            <title>Sam Glendenning</title>
            <meta name="description" content="99% code, 2% maths" />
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

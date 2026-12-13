import type { MetaDescriptor } from 'react-router'

const SITE_NAME = 'Sam Glendenning'
const SITE_URL = 'https://samglendenning.com'
const DESCRIPTION = '99% code, 2% maths'

export const pageMeta = ({ title, path }: { title?: string; path?: string } = {}): MetaDescriptor[] => [
    { title: title ? `${title} | ${SITE_NAME}` : SITE_NAME },
    { name: 'description', content: DESCRIPTION },
    ...(path ? [{ tagName: 'link', rel: 'canonical', href: new URL(path, SITE_URL).href }] : []),
]

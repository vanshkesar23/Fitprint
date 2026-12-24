import BrandDetailClient from './BrandDetailClient';
import { allBrands as brands } from '@/lib/brandSizeCharts';
export function generateStaticParams() { return brands.map(b => ({ id: b.id })); }
export default function Page() { return <BrandDetailClient />; }

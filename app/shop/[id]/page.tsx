import { redirect } from 'next/navigation';
import { products } from '@/lib/mockData';
export function generateStaticParams() { return products.map(p => ({ id: String(p.id) })); }
export default function ShopItemRedirectPage() { redirect('/demo'); }

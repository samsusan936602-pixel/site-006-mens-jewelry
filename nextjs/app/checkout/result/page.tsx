import Link from 'next/link';
export const metadata={title:'Payment status | Qelora',robots:{index:false,follow:false}};
export default function ResultPage(){return <div className="mx-auto max-w-xl px-4 py-24"><h1 className="text-3xl font-display">Payment status</h1><p className="mt-6">Open checkout in the browser you used to pay to view your verified order status.</p><Link href="/checkout" className="btn-primary mt-8 inline-block px-6 py-3">Check payment status</Link></div>;}

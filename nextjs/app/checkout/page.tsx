import { headers } from 'next/headers';
import Checkout from '@/components/checkout/Checkout';
export const dynamic='force-dynamic';
export const metadata={title:'Secure checkout | Qelora',robots:{index:false,follow:false}};
export default async function CheckoutPage(){const nonce=(await headers()).get('x-nonce')||'';return <Checkout nonce={nonce} />;}

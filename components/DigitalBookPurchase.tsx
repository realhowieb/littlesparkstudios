import CheckoutButton from "./CheckoutButton";
import { checkoutReady } from "@/lib/payments";
import type { ProductId } from "@/lib/digital-products";
const products: Record<string, ProductId> = {"sades-world-abc":"abc","sades-world-123":"numbers","sades-world-colors":"colors"};
export default function DigitalBookPurchase({slug}:{slug:string}) {
 const product=products[slug];
 if(!product || !checkoutReady()) return null;
 return <CheckoutButton product={product}>Digital PDF · $4.99</CheckoutButton>;
}

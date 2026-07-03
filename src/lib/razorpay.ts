// Loads the Razorpay Checkout script once and caches the promise, so
// multiple components (Checkout.tsx, Register.tsx) can call this safely
// without injecting the <script> tag more than once.
let razorpayScriptPromise: Promise<boolean> | null = null;

export function loadRazorpayScript(): Promise<boolean> {
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve) => {
    if (document.getElementById('razorpay-checkout-js')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-checkout-js';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

// The frontend is hosted on Hostinger; the /api functions are deployed
// separately on Vercel. Set VITE_API_BASE_URL (in .env.production,
// present at build time) to that Vercel deployment's URL, e.g.
// https://duxes-payments-api.vercel.app — no trailing slash.
// Falls back to a relative path so nothing breaks if this is ever run
// with the API on the same origin again.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export interface CreateOrderResponse {
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
  description: string;
}

export interface VerifyPaymentPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

// Calls our own backend (api/create-order, hosted on Vercel) — never calls
// Razorpay directly with the secret key, that only ever lives server-side.
// Deliberately does NOT send an amount: the backend looks up the
// authoritative price for courseId itself, so the amount charged always
// exactly matches the price shown on the site and can never be tampered
// with from the client.
export async function createOrder(params: {
  courseId: string;
  name: string;
  email: string;
  phone: string;
}): Promise<CreateOrderResponse> {
  const res = await fetch(`${API_BASE_URL}/api/create-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || 'Failed to create order');
  }
  return res.json();
}

// Calls our own backend (api/verify-payment, hosted on Vercel) to validate
// the HMAC signature Razorpay returns — this is what actually confirms
// the payment is genuine, never trust the client-side success callback
// alone.
export async function verifyPayment(
  payload: VerifyPaymentPayload & { courseId: string; name: string; email: string; phone: string }
): Promise<{ verified: boolean }> {
  const res = await fetch(`${API_BASE_URL}/api/verify-payment`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error('Payment verification failed');
  }
  return res.json();
}

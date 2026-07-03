// POST /api/verify-payment
// Deployed on Vercel, called cross-origin from the Hostinger-hosted
// frontend. Verifies the HMAC-SHA256 signature Razorpay returns after
// checkout — this is the step that actually proves a payment is genuine,
// the client-side "success" callback alone can be spoofed.
//
// TODO (when ready to go live): once verified, persist the registration
// (courseId, name, email, phone, paymentId) to a database or send it to
// a CRM/email notification — this function currently only verifies the
// signature and returns { verified: true }, it doesn't store anything yet.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import crypto from 'crypto';

function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    courseId,
    name,
    email,
    phone,
  } = req.body ?? {};

  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ error: 'Missing payment verification fields' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    console.error('RAZORPAY_KEY_SECRET is not configured');
    return res.status(500).json({ error: 'Payment gateway not configured' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  const isValid = expectedSignature === razorpay_signature;

  if (!isValid) {
    console.warn('Razorpay signature mismatch for order', razorpay_order_id);
    return res.status(400).json({ verified: false, error: 'Invalid payment signature' });
  }

  // TODO: persist { courseId, name, email, phone, razorpay_payment_id }
  // to your database / send confirmation email here.
  console.log('Payment verified for:', { courseId, name, email, phone, razorpay_payment_id });

  return res.status(200).json({ verified: true });
}

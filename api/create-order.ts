// POST /api/create-order
// Deployed on Vercel, called cross-origin from the Hostinger-hosted
// frontend. Creates a Razorpay order server-side (this is the only place
// the Key Secret is ever used — it must never reach the browser).
//
// SECURITY: the amount charged is NEVER taken from the client request.
// It is always looked up here from courseId against the same course data
// that powers the pricing shown on the site, so the amount Razorpay
// charges always exactly matches the course card's price with zero user
// (or tampered-request) intervention.
import type { VercelRequest, VercelResponse } from '@vercel/node';
import Razorpay from 'razorpay';
import { getCourseById } from '../src/data/courses';

const MASTERCLASS_PRICE = 99;
const MASTERCLASS_LABEL = '₹99 Masterclass';

// Only your Hostinger domain is allowed to call this endpoint — set
// ALLOWED_ORIGIN in Vercel's environment variables to your real domain,
// e.g. https://duxesacademy.com (no trailing slash).
function setCorsHeaders(req: VercelRequest, res: VercelResponse) {
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '*';
  res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCorsHeaders(req, res);

  // Browsers send an OPTIONS preflight request before the real POST when
  // calling a different origin — this must return 200 with the CORS
  // headers above, no body needed.
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { courseId, name, email, phone } = req.body ?? {};

  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Resolve the authoritative amount + description from courseId — this
  // is the single source of truth for what gets charged.
  let amount: number;
  let description: string;

  if (!courseId || courseId === 'masterclass') {
    amount = MASTERCLASS_PRICE;
    description = MASTERCLASS_LABEL;
  } else {
    const course = getCourseById(courseId);
    if (!course) {
      return res.status(400).json({ error: 'Unknown course' });
    }
    amount = course.offerPrice;
    description = course.title;
  }

  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    console.error('Razorpay keys are not configured in environment variables');
    return res.status(500).json({ error: 'Payment gateway not configured' });
  }

  const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });

  try {
    // Razorpay expects the amount in the smallest currency unit — paise
    // for INR, so ₹30,000 must be sent as 3000000, not 30000.
    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: 'INR',
      receipt: `${courseId || 'masterclass'}-${Date.now()}`,
      notes: { courseId: courseId || 'masterclass', name, email, phone },
    });

    return res.status(200).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId, // public Key ID only — safe to send to the client
      description,
    });
  } catch (err) {
    console.error('Razorpay order creation failed:', err);
    return res.status(500).json({ error: 'Could not create order' });
  }
}

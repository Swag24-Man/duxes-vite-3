import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { courses, getCourseById } from '../data/courses';
import { loadRazorpayScript, createOrder, verifyPayment } from '../lib/razorpay';

interface FormState {
  name: string;
  email: string;
  phone: string;
  courseId: string;
}

type Status = 'idle' | 'processing' | 'success' | 'error';

export default function Register() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', courseId: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const selectedCourse = form.courseId ? getCourseById(form.courseId) : undefined;
  // Purely for display on the button — the backend independently looks up
  // the same authoritative price from courseId, so this can never drift
  // from what's actually charged.
  const displayAmount = selectedCourse ? selectedCourse.offerPrice : 99;
  const label = selectedCourse ? selectedCourse.title : '₹99 Masterclass';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('processing');
    setErrorMessage('');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Could not load payment gateway. Check your connection and try again.');
      }

      const order = await createOrder({
        courseId: form.courseId || 'masterclass',
        name: form.name,
        email: form.email,
        phone: form.phone,
      });

      const razorpay = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Duxes Academy',
        description: order.description,
        order_id: order.orderId,
        prefill: { name: form.name, email: form.email, contact: form.phone },
        theme: { color: '#10899A' },
        handler: async (response) => {
          try {
            const result = await verifyPayment({
              ...response,
              courseId: form.courseId || 'masterclass',
              name: form.name,
              email: form.email,
              phone: form.phone,
            });
            setStatus(result.verified ? 'success' : 'error');
            if (!result.verified) {
              setErrorMessage('Payment could not be verified. Please contact support before retrying.');
            }
          } catch {
            setStatus('error');
            setErrorMessage('Payment succeeded but verification failed. Please contact support.');
          }
        },
        modal: {
          ondismiss: () => setStatus('idle'),
        },
      });

      razorpay.open();
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="register-page">
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">Apply Now</div>
        <h1>
          Apply for the <span className="ph-accent">₹99 Masterclass</span>
        </h1>
        <p className="course-detail-subtitle">
          Tell us a bit about yourself and pick a program — you'll be taken
          straight to secure checkout.
        </p>

        <div className="register-layout register-layout-single">
          {status === 'success' ? (
            <div className="register-form-card register-success">
              <div className="register-success-icon">✓</div>
              <h3>You're in!</h3>
              <p>
                Thanks, {form.name.split(' ')[0] || 'there'}. A confirmation
                has been sent to <strong>{form.email}</strong> for{' '}
                <strong>{label}</strong>.
              </p>
              <Link to="/courses" className="btn-ghost">
                Browse More Courses
              </Link>
            </div>
          ) : (
            <form className="register-form-card" onSubmit={handleSubmit}>
              <h3>Your details</h3>
              <div className="form-group">
                <label htmlFor="reg-name">Full Name</label>
                <input
                  id="reg-name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-email">Email Address</label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-phone">Phone Number</label>
                <input
                  id="reg-phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-course">Program</label>
                <select
                  id="reg-course"
                  required
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                  disabled={status === 'processing'}
                >
                  <option value="">₹99 Masterclass (Intro)</option>
                  {courses.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>

              {status === 'error' && errorMessage && (
                <p className="form-error">{errorMessage}</p>
              )}

              <button type="submit" className="enroll-btn form-submit-btn" disabled={status === 'processing'}>
                {status === 'processing' ? 'Opening secure checkout…' : `Pay ₹${displayAmount.toLocaleString()} & Apply`}
              </button>
              <p className="form-disclaimer">
                Payments are processed securely by Razorpay. We never store
                your card details.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

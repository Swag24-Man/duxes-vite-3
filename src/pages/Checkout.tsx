import { useState, FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';
import { loadRazorpayScript, createOrder, verifyPayment } from '../lib/razorpay';

interface FormState {
  name: string;
  email: string;
  phone: string;
}

type Status = 'idle' | 'processing' | 'success' | 'error';

export default function Checkout() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourseById(courseId) : undefined;

  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!course) return;

    setStatus('processing');
    setErrorMessage('');

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        throw new Error('Could not load payment gateway. Check your connection and try again.');
      }

      // No amount is sent from the client — the backend looks up the
      // price for course.id itself, so the amount charged always exactly
      // matches the price shown on this page.
      const order = await createOrder({
        courseId: course.id,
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
              courseId: course.id,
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

  if (!course) {
    return (
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">Registration</div>
        <h1>Course not found</h1>
        <p>
          We couldn't find that course.{' '}
          <Link to="/courses" className="rose">
            Browse all courses →
          </Link>
        </p>
      </section>
    );
  }

  return (
    <div className="register-page">
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">Registration</div>
        <h1>
          Register for <span className="ph-accent">{course.title}</span>
        </h1>
        <p className="course-detail-subtitle">{course.description}</p>

        <div className="register-layout">
          <div className="course-card register-summary-card">
            <div className="course-body">
              <div className="course-tag">{course.category}</div>
              <h3>{course.title}</h3>
              {course.startDate && (
                <div className="course-meta">
                  <div className="meta-item">
                    <span className="meta-icon">📅</span> {course.startDate}
                  </div>
                </div>
              )}
            </div>
            <div className="course-footer">
              <div className="course-price">
                <span className="slash">Offer</span> ₹{course.offerPrice.toLocaleString()}
                <del>₹{course.originalPrice.toLocaleString()}</del>
              </div>
            </div>
          </div>

          {status === 'success' ? (
            <div className="register-form-card register-success">
              <div className="register-success-icon">✓</div>
              <h3>You're registered!</h3>
              <p>
                Thanks, {form.name.split(' ')[0] || 'there'}. A confirmation has
                been sent to <strong>{form.email}</strong> for{' '}
                <strong>{course.title}</strong>.
              </p>
              <Link to="/courses" className="btn-ghost">
                Browse More Courses
              </Link>
            </div>
          ) : (
            <form className="register-form-card" onSubmit={handleSubmit}>
              <h3>Your details</h3>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  disabled={status === 'processing'}
                />
              </div>

              {status === 'error' && errorMessage && (
                <p className="form-error">{errorMessage}</p>
              )}

              <button type="submit" className="enroll-btn form-submit-btn" disabled={status === 'processing'}>
                {status === 'processing'
                  ? 'Opening secure checkout…'
                  : `Pay ₹${course.offerPrice.toLocaleString()} & Register`}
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

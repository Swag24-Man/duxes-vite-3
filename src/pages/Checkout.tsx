import { useState, FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';

interface FormState {
  name: string;
  email: string;
  phone: string;
}

export default function Checkout() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourseById(courseId) : undefined;

  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  // TODO: Payment gateway integration (Razorpay / Stripe)
  // 1. On submit, call POST /api/create-order with
  //    { courseId, name, email, phone, amount: course.offerPrice } to get an order/session id.
  // 2. Open the Razorpay/Stripe checkout widget with that order id.
  // 3. On success, call POST /api/verify-payment with the payment signature
  //    returned by the gateway to confirm and unlock enrollment.
  // 4. On failure, show an error state and allow retry.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder — no backend call yet, just captures the details client-side.
    // Example future implementation:
    //   const order = await fetch('/api/create-order', { method: 'POST', body: JSON.stringify({ courseId, ...form }) });
    //   openRazorpayCheckout(order);
    console.log('TODO: send registration to backend:', { courseId, ...form });
    setSubmitted(true);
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

          {submitted ? (
            <div className="register-form-card register-success">
              <div className="register-success-icon">✓</div>
              <h3>You're registered!</h3>
              <p>
                Thanks, {form.name.split(' ')[0] || 'there'}. Our team will reach
                out to <strong>{form.email}</strong> within 24 hours to confirm
                your seat in <strong>{course.title}</strong>.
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
                />
              </div>
              <button type="submit" className="enroll-btn form-submit-btn">
                Submit Registration
              </button>
              <p className="form-disclaimer">
                No payment is collected here yet — our team will contact you to
                complete enrollment.
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../data/courses';

interface FormState {
  name: string;
  email: string;
  phone: string;
  courseId: string;
}

export default function Register() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', courseId: '' });
  const [submitted, setSubmitted] = useState(false);

  // TODO: Payment gateway integration (Razorpay / Stripe)
  // 1. On submit, call POST /api/create-order with
  //    { courseId, name, email, phone } to get an order/session id.
  // 2. Open the Razorpay/Stripe checkout widget with that order id.
  // 3. On success, call POST /api/verify-payment with the payment signature
  //    returned by the gateway to confirm and unlock enrollment.
  // 4. On failure, show an error state and allow retry.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder — no backend call yet, just captures the details client-side.
    console.log('TODO: send registration to backend:', form);
    setSubmitted(true);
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
          Tell us a bit about yourself and pick a program — our team will
          reach out to confirm your seat.
        </p>

        <div className="register-layout register-layout-single">
          {submitted ? (
            <div className="register-form-card register-success">
              <div className="register-success-icon">✓</div>
              <h3>You're in!</h3>
              <p>
                Thanks, {form.name.split(' ')[0] || 'there'}. Our team will
                reach out to <strong>{form.email}</strong> within 24 hours to
                confirm your seat.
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
                />
              </div>
              <div className="form-group">
                <label htmlFor="reg-course">Program</label>
                <select
                  id="reg-course"
                  required
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                >
                  <option value="" disabled>
                    Select a program
                  </option>
                  <option value="masterclass">₹99 Masterclass (Intro)</option>
                  {courses.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="enroll-btn form-submit-btn">
                Submit Application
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

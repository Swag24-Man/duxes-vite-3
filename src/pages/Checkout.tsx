import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../data/courses';

export default function Checkout() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseId ? getCourseById(courseId) : undefined;

  // TODO: Payment gateway integration (Razorpay / Stripe)
  // 1. On mount / on "Pay Now" click, call POST /api/create-order with
  //    { courseId, amount: course.offerPrice } to get an order/session id.
  // 2. Open the Razorpay/Stripe checkout widget with that order id.
  // 3. On success, call POST /api/verify-payment with the payment signature
  //    returned by the gateway to confirm and unlock enrollment.
  // 4. On failure, show an error state and allow retry.
  const handlePayNow = () => {
    // Placeholder — no real payment call yet.
    // Example future implementation:
    //   const order = await fetch('/api/create-order', { method: 'POST', body: JSON.stringify({ courseId }) });
    //   openRazorpayCheckout(order);
    console.log('TODO: wire up payment gateway for course:', courseId);
    alert('Payment integration coming soon. This is a placeholder checkout page.');
  };

  if (!course) {
    return (
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">Checkout</div>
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
    <section className="page-hero">
      <div className="page-hero-grid" />
      <div className="page-hero-badge">Checkout</div>
      <h1>
        Register for <span className="ph-accent">{course.title}</span>
      </h1>
      <p>{course.description}</p>

      <div
        className="course-card"
        style={{ maxWidth: 480, margin: '32px auto 0', textAlign: 'left' }}
      >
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
          <div className="course-actions">
            <button type="button" className="enroll-btn" onClick={handlePayNow}>
              Pay Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

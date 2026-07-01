import { Banner } from '../types/banner';

export const banners: Banner[] = [
  {
    id: 'masterclass',
    slideClass: 'bs-1',
    image: '/images/banner-2.jpg',
    imageAlt:
      'Embedded Product Development Master Class. Hands-On Development, Real Projects, AI Integration, Industry Workflows. Only Rs 99. July 11th Saturday, 11:00 AM onwards.',
    href: 'https://duxesacademy.com/workshop',
    external: true,
    ctaLabel: 'Enroll Now — ₹99 →',
    ariaLabel: 'Embedded Product Development Master Class — Only Rs 99, Enroll Now',
  },
  {
    id: 'webinar',
    slideClass: 'bs-2',
    image: '/images/banner-3.jpg',
    imageAlt:
      'Master Embedded Systems and Stand Out in Interviews. Learn the skills companies actually hire for. Demo Class June 27th 2026, 12:00 PM.',
    href: 'https://duxesacademy.com/webinar',
    external: true,
    ctaLabel: 'Join Free Webinar →',
    ariaLabel: 'Master Embedded Systems and Stand Out in Interviews — Join Free Webinar',
  },
  {
    id: 'course-launch',
    slideClass: 'bs-3',
    image: '/images/banner-4.jpg',
    imageAlt:
      'New Course Launch. Embedded System Development Course. Learn to build, program, and launch real embedded products. Hands-On Learning, Real-World Projects, Build Practical Solutions, Expert Mentorship.',
    href: '/courses',
    external: false,
    ctaLabel: 'Register for Course →',
    ariaLabel: 'New Course Launch — Embedded System Development Course, Register for Course',
  },
  {
    id: 'careers',
    slideClass: 'bs-4',
    image: '/images/banner-5.jpg',
    imageAlt:
      'Building Careers in Embedded Systems, AI and Future Technologies. Industry-focused training, real-world projects, mentorship by experts, and careers that stand out.',
    href: '/courses',
    external: false,
    ctaLabel: 'Explore Programs →',
    ariaLabel: 'Building Careers in Embedded Systems, AI and Future Technologies',
  },
];

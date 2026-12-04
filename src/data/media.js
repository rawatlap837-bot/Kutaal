// EDIT ME: Coach photo/video, VSL, before-after photos, client results, video testimonials.
// Put video files in /public/videos/ and photo files in /public/images/.

export const MEDIA = {
  coachPhoto: "", // e.g. "/images/coach.jpg"
  vslVideo: "/videos/vsl.mp4",
  coachBefore: "/images/coach-service-background.jpeg",
  coachAfter: "/images/coach-transformation.jpeg",
  // 10 authorized before-and-after customer photo reviews
  clientResults: Array.from({ length: 10 }, (_, i) => ({
    img: `/images/client-result-${String(i + 1).padStart(2, "0")}.webp`,
    caption: `Verified Client Transformation #${i + 1}`,
  })),
  // 4 customer video testimonials
  videoTestimonials: [
    { name: "Client Testimonial 1", video: "/videos/testimonial-1.mp4" },
    { name: "Client Testimonial 2", video: "/videos/testimonial-2.mp4" },
    { name: "Client Testimonial 3", video: "/videos/testimonial-3.mp4" },
    { name: "Client Testimonial 4", video: "/videos/testimonial-4.mp4" },
  ],
};

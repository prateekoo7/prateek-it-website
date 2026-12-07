export interface TestimonialItem {
  id: string;
  name: string;
  business: string;
  quote: string;
}

/**
 * Client testimonials.
 * Keep empty until verified client feedback is collected.
 * The "Testimonials" section on the home page renders automatically once entries are added here.
 */
export const testimonials: TestimonialItem[] = [];

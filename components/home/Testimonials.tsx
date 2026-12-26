import { Section } from "@/components/home/Section";
import { ReviewCard } from "@/components/reviews/ReviewCard";
import { getTestimonials } from "@/lib/api/public";

// Real reviews from the database. The section is hidden until there is at least one.
export async function Testimonials() {
  const reviews = await getTestimonials().catch(() => []);
  if (reviews.length === 0) return null;

  return (
    <Section title="What buyers say">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <ReviewCard key={review._id} review={review} />
        ))}
      </div>
    </Section>
  );
}

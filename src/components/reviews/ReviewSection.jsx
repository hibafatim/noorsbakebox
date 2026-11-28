import ReviewCard from "./ReviewCard";
import { reviews } from "../../data/reviews.js";

function ReviewSection() {
  let total = 0;
  for (let i = 0; i < reviews.length; i++) {
    total += reviews[i].rating;
  }
  const average = reviews.length > 0 ? (total / reviews.length).toFixed(1) : 0;

  return (
    <section
      id="reviews"
      style={{
        maxWidth: "1100px",
        margin: "3.5rem auto",
        padding: "0 2rem",
      }}
    >
      <h2
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "1.85rem",
          color: "#4a1212",
          marginBottom: "0.4rem",
          textAlign: "center",
        }}
      >
        What Our Customers Say
      </h2>
      <p
        style={{
          textAlign: "center",
          color: "#7a665e",
          marginBottom: "0.75rem",
          fontSize: "0.95rem",
        }}
      >
        Sweet words from our regular visitors
      </p>

      {reviews.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "#6b5b53",
            fontSize: "1rem",
            marginTop: "1.5rem",
          }}
        >
          No reviews yet. Be the first!
        </p>
      ) : (
        <>
          <p
            style={{
              textAlign: "center",
              fontWeight: "bold",
              color: "#7a1c1c",
              fontSize: "1.05rem",
              marginBottom: "2rem",
            }}
          >
            Average rating: {average}
          </p>

          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                name={review.name}
                rating={review.rating}
                comment={review.comment}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default ReviewSection;
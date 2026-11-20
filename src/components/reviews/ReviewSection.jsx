import ReviewCard from "./ReviewCard";

function ReviewSection() {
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
          marginBottom: "2rem",
          fontSize: "0.95rem",
        }}
      >
        Sweet words from our regular visitors
      </p>

      <div
        style={{
          display: "flex",
          gap: "1.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <ReviewCard
          initials="AK"
          bgColor="#7a1c1c"
          name="Ayesha Khan"
          comment="The fudge brownies are unreal—crispy on the outside and super gooey inside. Easily the best stall on campus!"
        />
        <ReviewCard
          initials="ZR"
          bgColor="#9c3d1a"
          name="Zainab Raza"
          comment="Loved the warm nankhatai with evening chai. Fresh, buttery, and packaged so neatly in their signature box."
        />
      </div>
    </section>
  );
}

export default ReviewSection;
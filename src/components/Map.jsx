export default function Map() {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10">
            Visit Our Office
          </h2>
  
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Delhi&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            className="rounded-2xl"
          />
        </div>
      </section>
    );
  }
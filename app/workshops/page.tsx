export default function WorkshopsPage() {
  return (
    <div className="w-full">
      <section className="py-12 md:py-16 bg-secondary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">Workshops</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Learn traditional Ethiopian weaving techniques from master artisans.
          </p>
        </div>
      </section>
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border">
              <h2 className="text-xl font-bold mb-3">Beginner Weaving</h2>
              <p className="text-muted-foreground mb-4">Learn the basics of traditional loom weaving.</p>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded">Learn More</button>
            </div>
            <div className="bg-card p-6 rounded-lg border">
              <h2 className="text-xl font-bold mb-3">Advanced Techniques</h2>
              <p className="text-muted-foreground mb-4">Master complex patterns and designs.</p>
              <button className="bg-primary text-primary-foreground px-4 py-2 rounded">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
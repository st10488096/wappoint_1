export function About() {
  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Empowering South African Businesses
              </h2>
              <div className="space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                <p>
                  WAPPoint is a leading provider of payment solutions in South Africa, dedicated to helping businesses
                  of all sizes accept payments seamlessly and efficiently.
                </p>
                <p>
                  Based in Somerset West, we understand the unique challenges facing South African merchants. Our
                  solutions are designed to be affordable, reliable, and easy to use, with local support when you need
                  it.
                </p>
                <p>
                  Whether you're a small retailer, restaurant, or service provider, we have the right payment solution
                  to help your business thrive in today's digital economy.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/modern-retail-store-with-payment-terminal.jpg"
                  alt="Business using WAPPoint payment solutions"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/10 rounded-lg -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/5 rounded-lg -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

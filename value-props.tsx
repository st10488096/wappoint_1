export function ValueProps() {
  const values = [
    {
      number: "1",
      title: "Reliable Technology",
      description: "State-of-the-art mobile card machines and POS software designed for South African businesses",
    },
    {
      number: "2",
      title: "Value-Added Services",
      description: "Sell airtime, data, and electricity directly through your payment terminal",
    },
    {
      number: "3",
      title: "Local Support",
      description: "Dedicated support team based in Somerset West, ready to help your business succeed",
    },
  ]

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm font-medium text-muted-foreground mb-12 md:mb-16 tracking-wide">
            Why choose WAPPoint
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
            {values.map((value) => (
              <div key={value.number} className="space-y-4">
                <div className="text-6xl md:text-7xl font-bold text-foreground">{value.number}</div>
                <h3 className="text-xl md:text-2xl font-semibold text-foreground">{value.title}</h3>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

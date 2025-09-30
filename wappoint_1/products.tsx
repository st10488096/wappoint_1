import { Card, CardContent } from "./components/ui/card"
import { CreditCard, Smartphone, Zap } from "lucide-react"

export function Products() {
  const products = [
    {
      icon: CreditCard,
      title: "Mobile Card Machines",
      description: "Accept all major credit and debit cards with our portable, secure payment terminals",
      features: ["Contactless payments", "Chip & PIN", "Magnetic stripe", "Instant settlement"],
    },
    {
      icon: Smartphone,
      title: "POS Software",
      description: "Comprehensive point-of-sale software to manage your entire business operations",
      features: ["Inventory management", "Sales reporting", "Customer database", "Multi-location support"],
    },
    {
      icon: Zap,
      title: "Value-Added Services",
      description: "Generate additional revenue by selling essential services to your customers",
      features: ["Airtime sales", "Data bundles", "Electricity vouchers", "Bill payments"],
    },
  ]

  return (
    <section id="products" className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Complete Payment Solutions
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Everything you need to accept payments and grow your business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {products.map((product) => (
              <Card key={product.title} className="border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-6 md:p-8">
                  <div className="mb-6">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <product.icon className="w-6 h-6 md:w-7 md:h-7 text-accent" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3">{product.title}</h3>
                    <p className="text-base text-muted-foreground leading-relaxed mb-6">{product.description}</p>
                  </div>
                  <ul className="space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-accent mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

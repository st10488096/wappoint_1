export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4">WAPPoint</h3>
              <p className="text-primary-foreground/80 leading-relaxed mb-4">
                Smart payment solutions for South African businesses. Accept payments, manage your business, and grow
                your revenue.
              </p>
              <a
                href="https://wappoint.co.za"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
              >
                wappoint.co.za
              </a>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>Card Machines</li>
                <li>POS Software</li>
                <li>Airtime Sales</li>
                <li>Data Bundles</li>
                <li>Electricity</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/80">
                <li>About Us</li>
                <li>Contact</li>
                <li>Support</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-primary-foreground/60">
                © {new Date().getFullYear()} WAPPoint. All rights reserved.
              </p>
              <p className="text-sm text-primary-foreground/60">2 De Beers Ave, Somerset West, South Africa</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

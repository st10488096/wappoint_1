import { Header } from "./header"
import { Hero } from "./hero"
// import { ValueProps } from "./value-props"
// import { Products } from "./products"
// import { About } from "./about"
import { Contact } from "./contact"
import { Footer } from "./footer"
import { ValueProps } from "./value-props"
import { Products } from "./products"
import { About } from "./about"
export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ValueProps />
      <Products />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}

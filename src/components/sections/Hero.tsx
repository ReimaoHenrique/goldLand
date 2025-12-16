import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center bg-background text-foreground">
      <div className="absolute inset-0 bg-black opacity-50"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Forging the Future of Gold
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
          Gold Land is a forward-thinking mining company dedicated to responsible extraction and pioneering the future of asset tokenization through blockchain technology.
        </p>
        <div className="mt-8 flex justify-center space-x-4">
          <Link href="/operations">
            <Button size="lg" variant="outline">
              Learn about our operation
            </Button>
          </Link>
          <Link href="/technology">
            <Button size="lg">
              Our future technology
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

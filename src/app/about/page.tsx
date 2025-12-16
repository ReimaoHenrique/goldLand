import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AboutPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <h1 className="text-4xl font-bold text-center mb-8">About Gold Land</h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Our History</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Founded by a team of experienced geologists and mining engineers, Gold Land began with a vision to revolutionize the precious metals industry. Our journey started with the acquisition of a promising mining concession, and through years of dedicated exploration and sustainable development, we have grown into a leading name in gold extraction.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Mission & Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Our mission is to unlock the earth's value responsibly. We are committed to using cutting-edge technology to ensure efficient and safe mining operations. Our vision is to build a transparent and trustworthy ecosystem for gold, bridging the gap between traditional mining and the future of digital assets through our upcoming blockchain.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Commitment to Sustainability</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We believe that sustainable mining is not just a choice, but a responsibility. Gold Land is dedicated to minimizing our environmental impact, ensuring the well-being of our employees, and contributing to the local communities where we operate. Our commitment to transparency extends to our environmental and social governance.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

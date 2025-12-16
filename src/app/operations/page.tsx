import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

export default function OperationsPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <h1 className="text-4xl font-bold text-center mb-8">Mining Operations</h1>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>The Gold Land Mine</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Our primary mining operation is located in a geologically rich region, known for its high-grade gold deposits. The Gold Land mine is a state-of-the-art facility, designed for efficiency, safety, and minimal environmental impact. We utilize modern exploration techniques, including seismic imaging and core sampling, to precisely identify and extract gold-bearing ore.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Extraction Process Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Our extraction process is a multi-stage operation that adheres to the highest industry standards:</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span><strong>Drilling and Blasting:</strong> Controlled blasts are used to break up the ore-bearing rock.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span><strong>Milling:</strong> The ore is transported to our on-site mill, where it is crushed and ground into a fine powder.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span><strong>Extraction:</strong> Gold is separated from the ore using a safe and environmentally-conscious process.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span><strong>Refining:</strong> The extracted gold is then refined to achieve the highest level of purity.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Environmental Responsibility</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Gold Land is deeply committed to protecting the environment. Our operations are guided by a comprehensive environmental management plan that includes:</p>
            <ul className="mt-4 space-y-2">
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span>Water conservation and recycling programs.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span>Progressive land rehabilitation and reforestation projects.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span>Strict waste management and disposal protocols.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-1" />
                <span>Continuous monitoring of air and water quality.</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

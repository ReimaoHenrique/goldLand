import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, Shield, Link as LinkIcon } from "lucide-react";

export default function TechnologyPage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Technology & Blockchain Vision</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Gold Land is pioneering the integration of blockchain technology to bring unprecedented transparency and security to the precious metals industry.
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Traceability</CardTitle>
            <LinkIcon className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>Our blockchain will create an immutable record of our gold's journey, from the moment it's extracted to its final delivery. Each ounce of gold will have a unique digital identity, allowing for complete traceability and verification of its origin and purity. This ensures that our clients receive authentic, conflict-free gold.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Transparency</CardTitle>
            <Shield className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>We are committed to building a new standard of trust in the gold market. Our blockchain will provide a transparent ledger of all transactions, audits, and compliance data. This will offer our stakeholders a clear view of our operations, from production figures to environmental impact reports, fostering a culture of accountability.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Asset Tokenization</CardTitle>
            <Lock className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>Gold Land is exploring the tokenization of physical gold reserves. This will enable the creation of digital assets backed by real, audited gold. Asset tokenization has the potential to increase liquidity, reduce transaction costs, and make gold ownership more accessible and secure for a wider range of investors. This is a long-term vision, not a token sale.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

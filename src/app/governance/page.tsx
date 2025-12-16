import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Scale, FileText, Users } from "lucide-react";

export default function GovernancePage() {
  return (
    <div className="container mx-auto py-12 px-4 md:px-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Governance & Compliance</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Gold Land is committed to the highest standards of corporate governance, legal compliance, and regulatory responsibility.
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Legal Compliance</CardTitle>
            <Scale className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>We operate in full compliance with all applicable laws and regulations in the jurisdictions where we conduct business. Our legal framework ensures that all our mining activities, financial transactions, and corporate practices adhere to the strictest legal and ethical standards. We have a zero-tolerance policy for bribery and corruption.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Regulatory Responsibility</CardTitle>
            <FileText className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>Gold Land works closely with regulatory bodies to ensure that our operations meet and exceed industry best practices. This includes rigorous adherence to environmental protection, workplace safety, and labor standards. We are committed to transparent reporting and open communication with all regulatory authorities.</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Corporate Governance</CardTitle>
            <Users className="h-6 w-6 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <p>Our corporate governance principles are designed to ensure accountability, fairness, and transparency in our relationship with all stakeholders. Our Board of Directors provides independent oversight, and we are committed to protecting shareholder rights and promoting long-term, sustainable value creation through ethical and responsible leadership.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

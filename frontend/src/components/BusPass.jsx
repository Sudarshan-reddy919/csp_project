import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bus, Calendar, User, Phone, Mail, MapPin, Printer, Download, QrCode } from "lucide-react";
import { useEffect, useState } from "react";

const BusPass = () => {
  const [pass, setPass] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const base = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    fetch(`${base}/buspass/my`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        setPass(data);
        setLoading(false);
      });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Create a temporary element for download functionality
    const element = document.createElement('a');
    element.setAttribute('download', `bus-pass-${pass.passNumber}.html`);
    
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Bus Pass - ${pass.passNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .pass { max-width: 400px; margin: 0 auto; border: 2px solid #2160c2; border-radius: 12px; overflow: hidden; }
            .header { background: linear-gradient(135deg, #2160c2, #3b82f6); color: white; padding: 20px; text-align: center; }
            .content { padding: 20px; }
            .info-row { display: flex; justify-content: space-between; margin: 10px 0; }
            .qr-placeholder { width: 80px; height: 80px; border: 2px dashed #ccc; display: flex; align-items: center; justify-content: center; margin: 0 auto; }
          </style>
        </head>
        <body>
          <div class="pass">
            <div class="header">
              <h2>TransitPass</h2>
              <p>${pass.passType}</p>
            </div>
            <div class="content">
              <div class="info-row"><strong>Name:</strong> ${pass.name}</div>
              <div class="info-row"><strong>Pass #:</strong> ${pass.passNumber}</div>
              <div class="info-row"><strong>Valid Until:</strong> ${pass.validTill}</div>
              <div class="qr-placeholder">QR Code</div>
            </div>
          </div>
        </body>
      </html>
    `;
    
    element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent));
    element.click();
  };

  if (loading) return <div>Loading...</div>;
  if (!pass) return <div>No pass found.</div>;

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Your Digital Bus Pass
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your pass is ready! You can print it or download it for offline use.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Bus Pass Display */}
          <div className="space-y-6">
            <Card className="pass-card card-elegant border-2 border-primary/20 shadow-elegant print:shadow-none print:border-primary">
              <CardHeader className="bg-gradient-primary text-primary-foreground print:bg-primary">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <Bus className="h-8 w-8" />
                    <span className="text-2xl font-bold">TransitPass</span>
                  </div>
                  <Badge className="bg-primary-glow/20 text-primary-foreground border-primary-glow/30">
                    {pass.passType}
                  </Badge>
                  <div className="text-3xl font-bold mt-2">
                    {pass.price}
                    <span className="text-lg opacity-80">{pass.period}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Pass Number */}
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {pass.passNumber}
                    </div>
                    <div className="text-sm text-muted-foreground">Pass Number</div>
                  </div>

                  {/* User Information */}
                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center space-x-3">
                      <User className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <div className="font-semibold">{pass.name}</div>
                        <div className="text-sm text-muted-foreground">Pass Holder</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 print:hidden">
                      <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <div className="font-medium">{pass.holderEmail}</div>
                        <div className="text-sm text-muted-foreground">Email</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 print:hidden">
                      <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                      <div>
                        <div className="font-medium">{pass.holderPhone}</div>
                        <div className="text-sm text-muted-foreground">Phone</div>
                      </div>
                    </div>
                  </div>

                  {/* Validity Information */}
                  <div className="border-t pt-4 space-y-3">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-transport-green flex-shrink-0" />
                      <div>
                        <div className="font-medium">Issued: {pass.issueDate}</div>
                        <div className="text-sm text-muted-foreground">Issue Date</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-transport-orange flex-shrink-0" />
                      <div>
                        <div className="font-medium">Expires: {pass.validTill}</div>
                        <div className="text-sm text-muted-foreground">Valid Until</div>
                      </div>
                    </div>
                  </div>

                  {/* QR Code Placeholder */}
                  <div className="border-t pt-4 text-center">
                    <div className="w-20 h-20 mx-auto border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center mb-2">
                      <QrCode className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <div className="text-sm text-muted-foreground">Scan for verification</div>
                  </div>

                  {/* Terms */}
                  <div className="text-xs text-muted-foreground border-t pt-4 text-center">
                    <p>This pass is non-transferable and must be presented with valid ID.</p>
                    <p className="mt-1">For support: support@transitpass.com | (555) 123-4567</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions Panel */}
          <div className="space-y-6 print:hidden">
            <Card className="card-elegant">
              <CardHeader>
                <h3 className="text-xl font-bold text-foreground">Pass Actions</h3>
                <p className="text-muted-foreground">
                  Print your pass or download it for offline access
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  onClick={handlePrint}
                  className="w-full btn-hero transition-all duration-300 hover:scale-105"
                  size="lg"
                >
                  <Printer className="mr-2 h-5 w-5" />
                  Print Bus Pass
                </Button>

                <Button 
                  onClick={handleDownload}
                  variant="outline"
                  className="w-full transition-all duration-300 hover:scale-105"
                  size="lg"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download HTML
                </Button>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 flex items-center">
                    <MapPin className="mr-2 h-4 w-4 text-primary" />
                    Pass Benefits
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Unlimited rides on all routes</li>
                    <li>• 24/7 access to all buses</li>
                    <li>• Real-time tracking</li>
                    <li>• Mobile app integration</li>
                    <li>• Priority customer support</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardContent className="p-6">
                <h4 className="font-semibold mb-3 text-transport-orange">
                  Important Notes
                </h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Keep your pass visible during travel</li>
                  <li>• Report lost passes immediately</li>
                  <li>• Renewal required before expiry date</li>
                  <li>• Pass is non-transferable</li>
                  <li>• Valid ID required with pass</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusPass;
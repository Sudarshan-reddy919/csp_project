import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";

interface PassType {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
}

const PassTypes = () => {
  const [types, setTypes] = useState<PassType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/buspass/types")
      .then(res => res.json())
      .then(data => {
        setTypes(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Choose Your Perfect Pass
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We offer flexible pass options to meet everyone's transportation needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {types.map((pass, index) => (
            <Card 
              key={pass.id} 
              className="card-elegant relative overflow-hidden animate-fade-in-delayed"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center">
                <CardTitle className="text-xl">{pass.name}</CardTitle>
                <div className="text-3xl font-bold text-primary">
                  {pass.price}
                </div>
                <CardDescription>{pass.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3 mb-6">
                  {pass.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle className="h-5 w-5 text-transport-green mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className="w-full transition-all duration-300 hover:scale-105"
                  variant="outline"
                >
                  Choose {pass.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-card p-8 rounded-lg border">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Need Help Choosing?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our customer service team is here to help you find the perfect pass for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline">
                📞 Call +91 9456872211
              </Button>
              <Button variant="outline">
                💬 Live Chat Support
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PassTypes;
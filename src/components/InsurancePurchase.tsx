import { useState } from "react";
import { Shield, CreditCard, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";

const InsurancePurchase = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isPurchased, setIsPurchased] = useState(false);
  const { toast } = useToast();

  const handlePurchase = async () => {
    setIsLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsLoading(false);
      setIsPurchased(true);
      toast({
        title: "Insurance Activated",
        description: "Your 24-hour accident insurance is now active.",
      });
    }, 2000);
  };

  if (isPurchased) {
    return (
      <Card className="border-success bg-success/5 shadow-lg">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-xl font-bold text-success flex items-center justify-center gap-2">
            <CheckCircle className="w-6 h-6" />
            Insurance Active
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center space-y-2">
            <Badge className="bg-success text-success-foreground">
              Coverage Active - 23:45:12 remaining
            </Badge>
            <p className="text-sm text-muted-foreground">
              You're covered for accidents and medical emergencies during your trip.
            </p>
          </div>

          <div className="bg-success/10 p-4 rounded-lg space-y-2">
            <h4 className="font-semibold text-success">Coverage Details:</h4>
            <ul className="text-sm space-y-1">
              <li>• Medical expenses up to $50,000</li>
              <li>• Emergency evacuation coverage</li>
              <li>• 24/7 emergency assistance hotline</li>
              <li>• Personal accident protection</li>
            </ul>
          </div>

          <Button variant="outline" className="w-full">
            View Insurance Certificate
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
          <Shield className="w-6 h-6 text-primary" />
          Personal Accident Cover
        </CardTitle>
        <p className="text-muted-foreground">
          24-hour protection for your journey
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-primary">Ksh. 50</div>
          <div className="text-sm text-muted-foreground">Valid 24 Hours</div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm">Medical expenses up to $50,000</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm">Emergency evacuation and transportation</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm">24/7 emergency assistance hotline</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm">Personal accident and injury protection</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-sm">Lost baggage and personal items coverage</span>
          </div>
        </div>

        <Separator />

        <div className="bg-muted/50 p-4 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm">Instant Activation</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Coverage begins immediately after purchase and remains active for 24 hours.
            Perfect for single trips or day journeys.
          </p>
        </div>

        <Button
          onClick={handlePurchase}
          disabled={isLoading}
          className="w-full h-12 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all duration-200"
        >
          {isLoading ? (
            <>
              <CreditCard className="w-5 h-5 mr-2 animate-pulse" />
              Processing Payment...
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5 mr-2" />
              Purchase Insurance - Ksh. 50
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Secure payment processing. Coverage terms and conditions apply. Cancel anytime before activation.
        </p>
      </CardContent>
    </Card>
  );
};

export default InsurancePurchase;
import { useState } from "react";
import { AlertTriangle, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const PanicButton = () => {
  const [isActivated, setIsActivated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handlePanicActivation = async () => {
    setIsLoading(true);
    
    // Simulate API call to /api/panic
    try {
      // Get user location if possible
      const location = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
      });

      const panicData = {
        timestamp: new Date().toISOString(),
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        },
        userAgent: navigator.userAgent
      };

      // Simulate API call
      setTimeout(() => {
        setIsActivated(true);
        setIsLoading(false);
        
        toast({
          title: "Emergency Alert Activated",
          description: "Emergency services and your emergency contacts have been notified.",
          variant: "destructive",
        });

        // Auto-reset after 30 seconds for demo
        setTimeout(() => {
          setIsActivated(false);
        }, 30000);
      }, 1000);

    } catch (error) {
      setIsLoading(false);
      toast({
        title: "Emergency Alert Activated",
        description: "Emergency services have been notified. Location unavailable.",
        variant: "destructive",
      });
      setIsActivated(true);
      setTimeout(() => setIsActivated(false), 30000);
    }
  };

  const handleCancel = () => {
    setIsActivated(false);
    toast({
      title: "Emergency Alert Cancelled",
      description: "The emergency alert has been cancelled.",
    });
  };

  if (isActivated) {
    return (
      <Card className="border-emergency bg-emergency/5 shadow-xl animate-pulse">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-xl font-bold text-emergency flex items-center justify-center gap-2">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
            EMERGENCY ACTIVE
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-center">
          <div className="bg-emergency/10 p-4 rounded-lg space-y-2">
            <div className="flex items-center justify-center gap-2 text-emergency">
              <Phone className="w-5 h-5" />
              <span className="font-semibold">Emergency services notified</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-emergency">
              <MapPin className="w-5 h-5" />
              <span className="font-semibold">Location shared</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-emergency">
              <Clock className="w-5 h-5" />
              <span className="font-semibold">Response time: 3-5 minutes</span>
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Stay calm. Help is on the way. Keep your phone with you.
            </p>
            <Button 
              onClick={handleCancel}
              variant="outline" 
              className="w-full border-emergency text-emergency hover:bg-emergency hover:text-emergency-foreground"
            >
              Cancel Alert
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold">Emergency Assistance</CardTitle>
        <p className="text-muted-foreground">
          Tap the panic button if you feel unsafe or need immediate help
        </p>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <Button
          onClick={handlePanicActivation}
          disabled={isLoading}
          size="lg"
          className="w-full h-20 text-xl font-bold bg-gradient-to-r from-emergency to-emergency-glow hover:shadow-xl transform hover:scale-105 transition-all duration-200 rounded-xl"
        >
          {isLoading ? (
            <>
              <AlertTriangle className="w-6 h-6 mr-2 animate-spin" />
              ACTIVATING...
            </>
          ) : (
            <>
              <AlertTriangle className="w-6 h-6 mr-2" />
              PANIC BUTTON
            </>
          )}
        </Button>
        
        <div className="text-sm text-muted-foreground space-y-1">
          <p>This will immediately:</p>
          <ul className="text-left space-y-1 max-w-sm mx-auto">
            <li>• Alert emergency services</li>
            <li>• Send your location to authorities</li>
            <li>• Notify your emergency contacts</li>
            <li>• Start recording your surroundings</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default PanicButton;
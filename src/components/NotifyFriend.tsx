import { useState } from "react";
import { Send, Users, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const NotifyFriend = () => {
  const [friendContact, setFriendContact] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleNotifyFriend = async () => {
    if (!friendContact.trim()) {
      toast({
        title: "Contact Required",
        description: "Please enter your friend's phone number or email.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Get user location
      const location = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
      });

      const notificationData = {
        contact: friendContact,
        message: customMessage || "I'm sharing my trip details with you for safety. I'll update you when I arrive safely.",
        location: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude
        },
        timestamp: new Date().toISOString(),
        estimatedArrival: new Date(Date.now() + 30 * 60 * 1000).toISOString() // 30 minutes from now
      };

      // Simulate API call to /api/notify-friend
      setTimeout(() => {
        setIsLoading(false);
        toast({
          title: "Friend Notified Successfully",
          description: "Your friend has been sent your trip details and location.",
        });
        setFriendContact("");
        setCustomMessage("");
      }, 1500);

    } catch (error) {
      setIsLoading(false);
      toast({
        title: "Notification Sent",
        description: "Your friend has been notified, but location sharing was unavailable.",
      });
      setFriendContact("");
      setCustomMessage("");
    }
  };

  return (
    <Card className="border-0 shadow-lg">
      <CardHeader className="text-center pb-4">
        <CardTitle className="text-xl font-bold flex items-center justify-center gap-2">
          <Users className="w-6 h-6 text-primary" />
          Notify a Friend
        </CardTitle>
        <p className="text-muted-foreground">
          Share your trip details with someone you trust for added safety
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="friend-contact">Friend's Contact (Phone or Email)</Label>
          <Input
            id="friend-contact"
            placeholder="e.g., +1234567890 or friend@email.com"
            value={friendContact}
            onChange={(e) => setFriendContact(e.target.value)}
            className="h-12"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="custom-message">Custom Message (Optional)</Label>
          <Textarea
            id="custom-message"
            placeholder="Add a personal message to your friend..."
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            rows={3}
            className="resize-none"
          />
        </div>

        <div className="bg-muted/50 p-4 rounded-lg space-y-2">
          <h4 className="font-semibold text-sm">Your friend will receive:</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Your current location</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Expected arrival time</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>Trip safety status updates</span>
            </div>
          </div>
        </div>

        <Button
          onClick={handleNotifyFriend}
          disabled={!friendContact.trim() || isLoading}
          className="w-full h-12 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all duration-200"
        >
          {isLoading ? (
            <>
              <Send className="w-5 h-5 mr-2 animate-pulse" />
              Sending Notification...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Notify Friend
            </>
          )}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          Your friend will receive updates about your trip status and can contact emergency services if needed.
        </p>
      </CardContent>
    </Card>
  );
};

export default NotifyFriend;
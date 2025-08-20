import { Link } from "react-router-dom";
import { Shield, Car, Users, AlertTriangle, CreditCard, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import VehicleLookup from "@/components/VehicleLookup";
import PanicButton from "@/components/PanicButton";
import NotifyFriend from "@/components/NotifyFriend";
import InsurancePurchase from "@/components/InsurancePurchase";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary-glow rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold">RideGuard</h1>
              <p className="text-xs text-muted-foreground">Safety First Platform</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="outline" size="sm">
                <LogIn className="w-4 h-4 mr-2" />
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button size="sm" className="bg-gradient-to-r from-primary to-primary-glow">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
            Travel with Confidence
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Verify vehicle safety, connect with trusted drivers, and access emergency assistance. 
            Your journey's safety is our priority.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {/* Vehicle Lookup - Full Width */}
            <div className="lg:col-span-2">
              <VehicleLookup />
            </div>
            
            {/* Emergency Features */}
            <div className="space-y-6">
              <PanicButton />
              <NotifyFriend />
            </div>
            
            {/* Insurance */}
            <div>
              <InsurancePurchase />
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Complete Safety Solution</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need for safe and secure travel in one comprehensive platform
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Vehicle Verification</h3>
              <p className="text-sm text-muted-foreground">
                Instant safety checks on insurance, speed governors, and violation history
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-emergency/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-emergency" />
              </div>
              <h3 className="font-semibold mb-2">Emergency Assistance</h3>
              <p className="text-sm text-muted-foreground">
                One-tap panic button with instant emergency service connection
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-success" />
              </div>
              <h3 className="font-semibold mb-2">Friend Notifications</h3>
              <p className="text-sm text-muted-foreground">
                Share trip details and location with trusted contacts automatically
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-warning" />
              </div>
              <h3 className="font-semibold mb-2">Trip Insurance</h3>
              <p className="text-sm text-muted-foreground">
                Affordable 24-hour accident coverage for complete peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-lg font-semibold">RideGuard</span>
          </div>
          <p className="text-primary-foreground/80 text-sm">
            Making every journey safer, one ride at a time.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

import { useState } from "react";
import { Search, Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface VehicleData {
  plateNumber: string;
  model: string;
  year: number;
  hasInsurance: boolean;
  hasSpeedGovernor: boolean;
  overspeedHistory: number;
  lastVerified: string;
}

const VehicleLookup = () => {
  const [plateNumber, setPlateNumber] = useState("");
  const [vehicleData, setVehicleData] = useState<VehicleData | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLookup = async () => {
    if (!plateNumber.trim()) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setVehicleData({
        plateNumber: plateNumber.toUpperCase(),
        model: "Toyota Camry",
        year: 2022,
        hasInsurance: true,
        hasSpeedGovernor: true,
        overspeedHistory: 0,
        lastVerified: "2 hours ago"
      });
      setIsLoading(false);
    }, 1500);
  };

  const getVerificationStatus = () => {
    if (!vehicleData) return null;
    
    const verified = vehicleData.hasInsurance && vehicleData.hasSpeedGovernor && vehicleData.overspeedHistory === 0;
    return verified ? 'verified' : 'warning';
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card className="border-0 shadow-lg">
        <CardHeader className="text-center pb-4">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Vehicle Safety Lookup
          </CardTitle>
          <p className="text-muted-foreground">Enter a license plate to verify vehicle safety status</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Input
                placeholder="Enter license plate (e.g., ABC-123)"
                value={plateNumber}
                onChange={(e) => setPlateNumber(e.target.value)}
                className="pl-10 h-12 text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleLookup()}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
            <Button 
              onClick={handleLookup}
              disabled={!plateNumber.trim() || isLoading}
              className="h-12 px-8 bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all duration-200"
            >
              {isLoading ? "Verifying..." : "Lookup"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {vehicleData && (
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">Vehicle Information</CardTitle>
              <Badge 
                variant={getVerificationStatus() === 'verified' ? 'default' : 'destructive'}
                className={
                  getVerificationStatus() === 'verified' 
                    ? "bg-success text-success-foreground" 
                    : "bg-warning text-warning-foreground"
                }
              >
                {getVerificationStatus() === 'verified' ? (
                  <>
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified Safe
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3 h-3 mr-1" />
                    Needs Attention
                  </>
                )}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Vehicle Details</h4>
                <p className="text-lg font-bold">{vehicleData.plateNumber}</p>
                <p className="text-foreground">{vehicleData.year} {vehicleData.model}</p>
                <p className="text-sm text-muted-foreground">Last verified: {vehicleData.lastVerified}</p>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">Safety Status</h4>
                
                <div className="flex items-center gap-2">
                  <Shield className={`w-5 h-5 ${vehicleData.hasInsurance ? 'text-success' : 'text-warning'}`} />
                  <span className="font-medium">Insurance Coverage</span>
                  <Badge variant={vehicleData.hasInsurance ? 'default' : 'destructive'} className={vehicleData.hasInsurance ? 'bg-success-light text-success' : 'bg-warning-light text-warning'}>
                    {vehicleData.hasInsurance ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <Shield className={`w-5 h-5 ${vehicleData.hasSpeedGovernor ? 'text-success' : 'text-warning'}`} />
                  <span className="font-medium">Speed Governor</span>
                  <Badge variant={vehicleData.hasSpeedGovernor ? 'default' : 'destructive'} className={vehicleData.hasSpeedGovernor ? 'bg-success-light text-success' : 'bg-warning-light text-warning'}>
                    {vehicleData.hasSpeedGovernor ? 'Installed' : 'Missing'}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2">
                  <Shield className={`w-5 h-5 ${vehicleData.overspeedHistory === 0 ? 'text-success' : 'text-warning'}`} />
                  <span className="font-medium">Overspeed History</span>
                  <Badge variant={vehicleData.overspeedHistory === 0 ? 'default' : 'destructive'} className={vehicleData.overspeedHistory === 0 ? 'bg-success-light text-success' : 'bg-warning-light text-warning'}>
                    {vehicleData.overspeedHistory === 0 ? 'Clean Record' : `${vehicleData.overspeedHistory} violations`}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default VehicleLookup;
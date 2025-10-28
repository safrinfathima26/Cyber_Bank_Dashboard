import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { toast } from "sonner";
import { Eye, EyeOff, CreditCard } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Cards = () => {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [showCVV, setShowCVV] = useState(false);

  const mockCard = {
    holderName: user?.name || "User Name",
    cardNumber: "****  ****  ****  4532",
    expiryDate: "12/28",
    cvv: "123"
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === user?.password) {
      setIsAuthenticated(true);
      toast.success("Authentication successful");
    } else {
      toast.error("Incorrect password");
    }
    setPassword("");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header title="Accounts and Cards" />
        
        <main className="flex-1 p-8">
          <Dialog open={!isAuthenticated} onOpenChange={() => {}}>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Authentication Required</DialogTitle>
                <DialogDescription>
                  Please enter your password to access card details
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handlePasswordSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button type="submit" className="w-full">Verify</Button>
              </form>
            </DialogContent>
          </Dialog>

          {isAuthenticated && (
            <div className="max-w-4xl mx-auto space-y-8">
              <div className="relative">
                <Card className="bg-gradient-to-br from-primary to-purple-600 text-white border-none shadow-card overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
                  
                  <CardContent className="relative p-8 space-y-8">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-10 h-10" />
                        <span className="text-xl font-bold">CyberBank</span>
                      </div>
                      <div className="w-12 h-12 bg-white/20 rounded-full" />
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm text-white/70">Card Number</p>
                      <p className="text-2xl font-bold tracking-wider">{mockCard.cardNumber}</p>
                    </div>

                    <div className="flex items-end justify-between">
                      <div className="space-y-1">
                        <p className="text-xs text-white/70">Card Holder</p>
                        <p className="text-lg font-semibold uppercase">{mockCard.holderName}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-white/70">Expires</p>
                        <p className="text-lg font-semibold">{mockCard.expiryDate}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-white/70">CVV</p>
                        <div className="flex items-center gap-2">
                          <p className="text-lg font-semibold">
                            {showCVV ? mockCard.cvv : "•••"}
                          </p>
                          <button
                            onClick={() => setShowCVV(!showCVV)}
                            className="text-white/70 hover:text-white"
                          >
                            {showCVV ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-6">Card Details</h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Card Holder Name</Label>
                      <p className="text-lg font-medium text-foreground">{mockCard.holderName}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Card Number</Label>
                      <p className="text-lg font-medium text-foreground">{mockCard.cardNumber}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Expiry Date</Label>
                      <p className="text-lg font-medium text-foreground">{mockCard.expiryDate}</p>
                    </div>
                    <div className="space-y-2">
                      <Label>CVV</Label>
                      <div className="flex items-center gap-3">
                        <p className="text-lg font-medium text-foreground">
                          {showCVV ? mockCard.cvv : "•••"}
                        </p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setShowCVV(!showCVV)}
                        >
                          {showCVV ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Cards;

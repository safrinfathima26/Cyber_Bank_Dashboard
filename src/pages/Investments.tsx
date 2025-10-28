import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { mockInvestments } from "@/lib/mockData";
import { formatCurrency } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Plus } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";

const Investments = () => {
  const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.invested, 0);
  const totalCurrent = mockInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalReturns = totalCurrent - totalInvested;
  const returnsPercentage = ((totalReturns / totalInvested) * 100).toFixed(2);

  const handleAddInvestment = () => {
    toast.success("Add investment feature coming soon!");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header title="Investments" />
        
        <main className="flex-1 p-8 space-y-6">
          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="shadow-card">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Total Invested</p>
                <p className="text-3xl font-bold text-foreground">{formatCurrency(totalInvested)}</p>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">Current Value</p>
                <p className="text-3xl font-bold text-foreground">{formatCurrency(totalCurrent)}</p>
              </CardContent>
            </Card>

            <Card className="shadow-card bg-success text-success-foreground">
              <CardContent className="p-6">
                <p className="text-sm mb-2 opacity-90">Total Returns</p>
                <p className="text-3xl font-bold">{formatCurrency(totalReturns)}</p>
                <p className="text-sm mt-1 opacity-90">+{returnsPercentage}%</p>
              </CardContent>
            </Card>
          </div>

          {/* Investment List */}
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Your Investments</CardTitle>
                <Button onClick={handleAddInvestment}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Investment
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockInvestments.map((investment) => {
                  const returns = investment.currentValue - investment.invested;
                  const progress = (investment.currentValue / (investment.invested * 1.5)) * 100;
                  
                  return (
                    <div
                      key={investment.id}
                      className="p-6 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-foreground">{investment.name}</h3>
                          <p className="text-sm text-muted-foreground">{investment.type}</p>
                        </div>
                        <div className="flex items-center gap-2 text-success">
                          <TrendingUp className="w-5 h-5" />
                          <span className="font-bold">+{investment.returns}%</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Invested</p>
                          <p className="text-lg font-semibold text-foreground">
                            {formatCurrency(investment.invested)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Current Value</p>
                          <p className="text-lg font-semibold text-foreground">
                            {formatCurrency(investment.currentValue)}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Returns</p>
                          <p className="text-lg font-semibold text-success">
                            {formatCurrency(returns)}
                          </p>
                        </div>
                      </div>

                      <Progress value={progress} className="h-2" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Investments;

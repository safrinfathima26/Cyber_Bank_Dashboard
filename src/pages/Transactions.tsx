import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { mockTransactions } from "@/lib/mockData";
import { formatCurrency } from "@/lib/auth";
import { Coffee, ShoppingBag, ArrowLeftRight, Building, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Transactions = () => {
  const [filter, setFilter] = useState<"all" | "expense" | "income">("all");

  const getIcon = (iconName: string) => {
    const icons = {
      coffee: Coffee,
      "shopping-bag": ShoppingBag,
      "arrow-left-right": ArrowLeftRight,
      building: Building,
      zap: Zap,
      fuel: ArrowLeftRight,
    };
    return icons[iconName as keyof typeof icons] || Coffee;
  };

  const filteredTransactions = mockTransactions.filter(
    (t) => filter === "all" || t.type === filter
  );

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header title="Transaction History" />
        
        <main className="flex-1 p-8">
          <Card className="shadow-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>All Transactions</CardTitle>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant={filter === "all" ? "default" : "outline"}
                    onClick={() => setFilter("all")}
                  >
                    All
                  </Button>
                  <Button
                    size="sm"
                    variant={filter === "expense" ? "default" : "outline"}
                    onClick={() => setFilter("expense")}
                  >
                    Expense
                  </Button>
                  <Button
                    size="sm"
                    variant={filter === "income" ? "default" : "outline"}
                    onClick={() => setFilter("income")}
                  >
                    Income
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredTransactions.map((transaction) => {
                  const Icon = getIcon(transaction.icon);
                  const bgColor = transaction.type === "income" 
                    ? "bg-success/10" 
                    : transaction.category === "Market" 
                    ? "bg-pink-100" 
                    : transaction.category === "Quick Transfer"
                    ? "bg-blue-100"
                    : "bg-orange-100";
                  
                  return (
                    <div
                      key={transaction.id}
                      className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                    >
                      <div className={`w-14 h-14 rounded-full ${bgColor} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-lg">{transaction.category}</p>
                        <p className="text-sm text-muted-foreground">{transaction.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {transaction.date.toLocaleDateString('en-IN', { 
                            day: 'numeric', 
                            month: 'short', 
                            year: 'numeric' 
                          })}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className={`text-xl font-bold ${transaction.amount > 0 ? 'text-success' : 'text-foreground'}`}>
                          {formatCurrency(transaction.amount)}
                        </span>
                        <p className={`text-sm ${transaction.amount > 0 ? 'text-success' : 'text-destructive'}`}>
                          {transaction.type === "income" ? "Credit" : "Debit"}
                        </p>
                      </div>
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

export default Transactions;

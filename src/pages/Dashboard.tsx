import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import { mockTransactions, mockStatistics, mockSpendingOverview, mockQuickTransferUsers } from "@/lib/mockData";
import { formatCurrency } from "@/lib/auth";
import { 
  Coffee, 
  ShoppingBag, 
  ArrowLeftRight, 
  Plus,
  TrendingUp,
  TrendingDown,
  Plane
} from "lucide-react";
import { BarChart, Bar, XAxis, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

const Dashboard = () => {
  const [filter, setFilter] = useState<"all" | "expense" | "income">("all");
  
  const getIcon = (iconName: string) => {
    const icons = {
      coffee: Coffee,
      "shopping-bag": ShoppingBag,
      "arrow-left-right": ArrowLeftRight,
    };
    return icons[iconName as keyof typeof icons] || Coffee;
  };

  const filteredTransactions = mockTransactions
    .filter(t => filter === "all" || t.type === filter)
    .slice(0, 5);

  const savingsChartData = [5500, 5200, 5700, 6000, 6200, 6500, 6700];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Header title="Dashboard" />
        
        <main className="flex-1 p-8 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StatCard
              title="Total Balance"
              amount={10000.00}
              change={2.35}
              income={30000.00}
              expense={20000.00}
            />
            
            <StatCard
              title="Total Savings"
              amount={5000.00}
              change={1.50}
              chartData={savingsChartData}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Statistics Chart */}
            <div className="lg:col-span-2 bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Statistics</h2>
                <select className="px-4 py-2 rounded-lg bg-background border border-border text-sm">
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>
              
              <div className="flex items-center gap-6 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-expense"></div>
                  <span className="text-muted-foreground">Expense</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-chart-income"></div>
                  <span className="text-muted-foreground">Income</span>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={mockStatistics}>
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Bar dataKey="expense" fill="hsl(var(--chart-expense))" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="income" fill="hsl(var(--chart-income))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Recent Transactions */}
            <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">Transactions</h2>
                <button className="text-sm text-primary hover:underline">View all</button>
              </div>

              <div className="flex gap-2 mb-4">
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

              <div className="space-y-3">
                {filteredTransactions.map((transaction) => {
                  const Icon = getIcon(transaction.icon);
                  const bgColor = transaction.type === "income" 
                    ? "bg-success/10" 
                    : transaction.category === "Market" 
                    ? "bg-accent/50" 
                    : transaction.category === "Quick Transfer"
                    ? "bg-primary/10"
                    : "bg-muted";
                  
                  return (
                    <div key={transaction.id} className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-full ${bgColor} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">{transaction.category}</p>
                        <p className="text-sm text-muted-foreground truncate">{transaction.description}</p>
                      </div>
                      <span className={`font-bold ${transaction.amount > 0 ? 'text-success' : 'text-foreground'}`}>
                        {formatCurrency(transaction.amount)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Goals Card */}
            <div className="bg-gradient-to-br from-pink-200/90 to-pink-100/80 dark:from-pink-900/40 dark:to-pink-800/30 rounded-2xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-foreground">Goals</h3>
                <div className="flex gap-2">
                  <button className="text-foreground/60 hover:text-foreground">‹</button>
                  <button className="text-foreground/60 hover:text-foreground">›</button>
                </div>
              </div>
              <p className="text-sm text-foreground/70 mb-6">Summer Vacations</p>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                  <Plane className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-foreground mb-1">50% Reached</p>
                  <Progress value={50} className="h-2" />
                </div>
              </div>
            </div>

            {/* Spending Overview */}
            <div className="bg-gradient-to-br from-blue-200/90 to-blue-100/80 dark:from-blue-900/40 dark:to-blue-800/30 rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-bold text-foreground mb-6">Spending Overview</h3>
              <div className="space-y-3">
                {mockSpendingOverview.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground/70">{item.percentage}% {item.category}</span>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Transfer */}
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Quick Transfer</h3>
                <div className="flex gap-2">
                  <button className="text-white/60 hover:text-white">‹</button>
                  <button className="text-white/60 hover:text-white">›</button>
                </div>
              </div>
              
              <div className="flex gap-3 items-center">
                <button className="flex flex-col items-center gap-2 group">
                  <div className="w-14 h-14 rounded-full border-2 border-dashed border-white/30 flex items-center justify-center group-hover:border-white/50 transition-colors">
                    <Plus className="w-6 h-6 text-white/70" />
                  </div>
                  <span className="text-xs text-white/70">Add New</span>
                </button>
                
                {mockQuickTransferUsers.map((user) => (
                  <button key={user.id} className="flex flex-col items-center gap-2">
                    <Avatar className="w-14 h-14 border-2 border-white/20">
                      <AvatarFallback className="bg-primary text-primary-foreground font-bold">
                        {user.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-white/70">{user.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

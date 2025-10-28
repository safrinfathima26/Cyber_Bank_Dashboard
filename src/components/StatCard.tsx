import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { formatCurrency } from "@/lib/auth";

interface StatCardProps {
  title: string;
  amount: number;
  change: number;
  income?: number;
  expense?: number;
  chartData?: number[];
}

const StatCard = ({ title, amount, change, income, expense, chartData }: StatCardProps) => {
  const isPositive = change >= 0;

  return (
    <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`flex items-center gap-1 text-sm font-semibold ${isPositive ? 'text-success' : 'text-destructive'}`}>
          {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {Math.abs(change)}%
        </div>
      </div>
      
      <div className="text-3xl font-bold text-foreground mb-4">
        {formatCurrency(amount)}
      </div>

      {(income !== undefined || expense !== undefined) && (
        <div className="flex items-center gap-6 text-sm">
          {income !== undefined && (
            <div className="flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-success" />
              <span className="text-muted-foreground">Income</span>
              <span className="font-semibold text-foreground">{formatCurrency(income)}</span>
            </div>
          )}
          {expense !== undefined && (
            <div className="flex items-center gap-2">
              <ArrowDownRight className="w-4 h-4 text-destructive" />
              <span className="text-muted-foreground">Expense</span>
              <span className="font-semibold text-foreground">{formatCurrency(expense)}</span>
            </div>
          )}
        </div>
      )}

      {chartData && (
        <div className="flex items-end gap-1 h-16 mt-4">
          {chartData.map((value, index) => (
            <div
              key={index}
              className="flex-1 bg-primary rounded-t transition-all hover:opacity-80"
              style={{ height: `${(value / Math.max(...chartData)) * 100}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default StatCard;

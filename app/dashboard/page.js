import { createClient } from "@/lib/supabase/server";
import { SummaryCard } from "@/components/SummaryCard";
import { IncomeExpenseChart } from "@/components/IncomeExpenseChart";
import { format, startOfMonth, endOfMonth, subMonths } from "date-fns";

async function getDashboardData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { income: 0, expense: 0, balance: 0, chartData: [] };

  // Get current month range
  const now = new Date();
  const monthStart = format(startOfMonth(now), "yyyy-MM-dd");
  const monthEnd = format(endOfMonth(now), "yyyy-MM-dd");

  // Get current month transactions
  const { data: transactions } = await supabase
    .from("transactions")
    .select("amount, type")
    .eq("user_id", user.id)
    .gte("date", monthStart)
    .lte("date", monthEnd);

  // Calculate totals
  const income =
    transactions
      ?.filter((t) => t.type === "income")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

  const expense =
    transactions
      ?.filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

  const balance = income - expense;

  // Get last 6 months data for chart
  const chartData = [];
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const start = format(startOfMonth(monthDate), "yyyy-MM-dd");
    const end = format(endOfMonth(monthDate), "yyyy-MM-dd");

    const { data: monthTransactions } = await supabase
      .from("transactions")
      .select("amount, type")
      .eq("user_id", user.id)
      .gte("date", start)
      .lte("date", end);

    const monthIncome =
      monthTransactions
        ?.filter((t) => t.type === "income")
        .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

    const monthExpense =
      monthTransactions
        ?.filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 0;

    chartData.push({
      month: format(monthDate, "MMM"),
      income: monthIncome,
      expense: monthExpense,
    });
  }

  return { income, expense, balance, chartData };
}

export default async function DashboardPage() {
  const { income, expense, balance, chartData } = await getDashboardData();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Your financial overview for this month
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <SummaryCard
          title="Total Income"
          value={income}
          icon="💰"
          className="border-l-4 border-l-green-500"
        />
        <SummaryCard
          title="Total Expense"
          value={expense}
          icon="💸"
          className="border-l-4 border-l-red-500"
        />
        <SummaryCard
          title="Balance"
          value={balance}
          icon="🏦"
          className={`border-l-4 ${
            balance >= 0 ? "border-l-blue-500" : "border-l-orange-500"
          }`}
        />
      </div>

      {/* Chart */}
      <IncomeExpenseChart data={chartData} />
    </div>
  );
}

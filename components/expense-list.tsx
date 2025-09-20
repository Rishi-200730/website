"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Trash2, Receipt } from "lucide-react"
import type { Expense } from "@/app/page"

interface ExpenseListProps {
  expenses: Expense[]
  onDeleteExpense: (id: string) => void
}

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Transportation: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Shopping: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Entertainment: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  "Bills & Utilities": "bg-red-500/20 text-red-300 border-red-500/30",
  Healthcare: "bg-green-500/20 text-green-300 border-green-500/30",
  Travel: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  Education: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Other: "bg-gray-500/20 text-gray-300 border-gray-500/30",
}

export function ExpenseList({ expenses, onDeleteExpense }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <Receipt className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground text-center">No expenses yet. Add your first expense to get started!</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="h-5 w-5 text-primary" />
          Recent Expenses
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border/50"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium text-pretty">{expense.description}</h3>
                  <Badge variant="outline" className={categoryColors[expense.category] || categoryColors["Other"]}>
                    {expense.category}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  {new Date(expense.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-lg font-semibold text-primary">${expense.amount.toFixed(2)}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDeleteExpense(expense.id)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

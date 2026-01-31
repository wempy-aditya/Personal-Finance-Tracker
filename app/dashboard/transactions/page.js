"use client";

import { useState, useEffect } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { TransactionTable } from "@/components/TransactionTable";
import { TransactionForm } from "@/components/TransactionForm";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editTransaction, setEditTransaction] = useState(null);
  const [error, setError] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setIsLoading(true);
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      // Fetch transactions with category info
      const { data: transactionsData, error: transactionsError } =
        await supabase
          .from("transactions")
          .select(
            `
            *,
            categories (
              id,
              name,
              type
            )
          `
          )
          .eq("user_id", user.id)
          .order("date", { ascending: false })
          .order("created_at", { ascending: false });

      if (transactionsError) {
        setError(transactionsError.message);
      } else {
        setTransactions(transactionsData || []);
      }

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from("categories")
        .select("*")
        .eq("user_id", user.id)
        .order("name", { ascending: true });

      setCategories(categoriesData || []);
    }
    setIsLoading(false);
  }

  async function handleSubmit(formData) {
    setIsSaving(true);
    setError(null);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setError("You must be logged in");
      setIsSaving(false);
      return;
    }

    const transactionData = {
      user_id: user.id,
      type: formData.type,
      category_id: formData.category_id || null,
      amount: formData.amount,
      date: formData.date,
      note: formData.note || null,
    };

    let error;

    if (formData.id) {
      // Update existing transaction
      const { error: updateError } = await supabase
        .from("transactions")
        .update(transactionData)
        .eq("id", formData.id);
      error = updateError;
    } else {
      // Insert new transaction
      const { error: insertError } = await supabase
        .from("transactions")
        .insert(transactionData);
      error = insertError;
    }

    if (error) {
      setError(error.message);
    } else {
      setIsFormOpen(false);
      setEditTransaction(null);
      fetchData();
    }
    setIsSaving(false);
  }

  async function handleDelete(id) {
    setIsSaving(true);
    const { error } = await supabase
      .from("transactions")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
    } else {
      fetchData();
    }
    setIsSaving(false);
  }

  function handleEdit(transaction) {
    setEditTransaction(transaction);
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditTransaction(null);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">
            Manage your income and expenses
          </p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>Add Transaction</Button>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isLoading ? (
        <div className="text-center py-10">Loading transactions...</div>
      ) : (
        <TransactionTable
          transactions={transactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={isSaving}
        />
      )}

      <TransactionForm
        open={isFormOpen}
        onClose={handleCloseForm}
        onSubmit={handleSubmit}
        categories={categories}
        transaction={editTransaction}
        isLoading={isSaving}
      />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Pencil, Plus, Receipt, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AmountDisplay } from "../components/AmountDisplay";
import { CategoryBadge } from "../components/CategoryBadge";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { useCategoryNames } from "../hooks/useCategories";
import {
  useAddTransaction,
  useDeleteTransaction,
  useEditTransaction,
  useTransactions,
} from "../hooks/useTransactions";
import type { Transaction, TransactionId, TransactionInput } from "../types";

// ─── Transaction Form ─────────────────────────────────────────────────────────

interface FormValues {
  amount: string;
  category: string;
  date: string;
  description: string;
}

const emptyForm: FormValues = {
  amount: "",
  category: "",
  date: new Date().toISOString().slice(0, 10),
  description: "",
};

interface FormErrors {
  amount?: string;
  category?: string;
  date?: string;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const parsed = Number.parseFloat(values.amount);
  if (!values.amount || Number.isNaN(parsed) || parsed <= 0) {
    errors.amount = "Amount must be a positive number.";
  }
  if (!values.category) errors.category = "Please select a category.";
  if (!values.date) errors.date = "Date is required.";
  return errors;
}

interface TransactionFormProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  initialValues?: FormValues;
  mode: "add" | "edit";
  onSubmit: (input: TransactionInput) => Promise<void>;
  categories: string[];
  isSubmitting: boolean;
}

function TransactionFormDialog({
  open,
  onOpenChange,
  initialValues,
  mode,
  onSubmit,
  categories,
  isSubmitting,
}: TransactionFormProps) {
  const [form, setForm] = useState<FormValues>(initialValues ?? emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Sync when opened/initialValues change
  useState(() => {
    if (open) {
      setForm(initialValues ?? emptyForm);
      setErrors({});
      setTouched({});
    }
  });

  function handleChange(field: keyof FormValues, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      const newErrors = validateForm({ ...form, [field]: value });
      setErrors((prev) => ({
        ...prev,
        [field]: newErrors[field as keyof FormErrors],
      }));
    }
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const newErrors = validateForm(form);
    setErrors((prev) => ({
      ...prev,
      [field]: newErrors[field as keyof FormErrors],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched = { amount: true, category: true, date: true };
    setTouched(allTouched);
    const newErrors = validateForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const input: TransactionInput = {
      amount: Number.parseFloat(form.amount),
      category: form.category,
      date: form.date,
      description: form.description.trim() || undefined,
    };
    await onSubmit(input);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-semibold">
            {mode === "add" ? "Add Transaction" : "Edit Transaction"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-1">
          {/* Amount */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-amount" className="text-sm font-medium">
              Amount <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium select-none">
                $
              </span>
              <Input
                id="tx-amount"
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={(e) => handleChange("amount", e.target.value)}
                onBlur={() => handleBlur("amount")}
                className={`pl-7 tabular-nums ${errors.amount ? "border-destructive" : ""}`}
                data-ocid="tx-amount-input"
                autoComplete="off"
              />
            </div>
            {errors.amount && (
              <p className="text-xs text-destructive">{errors.amount}</p>
            )}
          </div>

          {/* Category */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-category" className="text-sm font-medium">
              Category <span className="text-destructive">*</span>
            </Label>
            <Select
              value={form.category}
              onValueChange={(v) => {
                handleChange("category", v);
                handleBlur("category");
              }}
            >
              <SelectTrigger
                id="tx-category"
                className={errors.category ? "border-destructive" : ""}
                data-ocid="tx-category-select"
              >
                <SelectValue placeholder="Select category…" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.category && (
              <p className="text-xs text-destructive">{errors.category}</p>
            )}
          </div>

          {/* Date */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-date" className="text-sm font-medium">
              Date <span className="text-destructive">*</span>
            </Label>
            <Input
              id="tx-date"
              type="date"
              value={form.date}
              onChange={(e) => handleChange("date", e.target.value)}
              onBlur={() => handleBlur("date")}
              className={errors.date ? "border-destructive" : ""}
              data-ocid="tx-date-input"
            />
            {errors.date && (
              <p className="text-xs text-destructive">{errors.date}</p>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <Label htmlFor="tx-desc" className="text-sm font-medium">
              Description{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="tx-desc"
              placeholder="e.g. Whole Foods Market"
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className="resize-none"
              rows={2}
              data-ocid="tx-description-input"
            />
          </div>

          <DialogFooter className="pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className={
                mode === "add"
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : undefined
              }
              data-ocid={mode === "add" ? "tx-add-submit" : "tx-edit-submit"}
            >
              {isSubmitting
                ? mode === "add"
                  ? "Adding…"
                  : "Saving…"
                : mode === "add"
                  ? "Add Transaction"
                  : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Table Skeleton ───────────────────────────────────────────────────────────

function TransactionTableSkeleton() {
  return (
    <div className="divide-y divide-border">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={`skeleton-row-${String(i)}`}
          className="flex items-center gap-4 px-6 py-4"
        >
          <Skeleton className="h-4 w-20 shrink-0" />
          <Skeleton className="h-4 flex-1" />
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-4 w-20 shrink-0" />
          <Skeleton className="h-8 w-8 rounded-md" />
          <Skeleton className="h-8 w-8 rounded-md" />
        </div>
      ))}
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────

function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="tx-empty-state"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
        <Receipt className="h-8 w-8 text-muted-foreground" />
      </div>
      <p className="font-display text-lg font-semibold text-foreground mb-1">
        No transactions yet
      </p>
      <p className="text-sm text-muted-foreground mb-6 max-w-xs">
        Start tracking your spending by adding your first transaction.
      </p>
      <Button
        onClick={onAdd}
        className="bg-accent text-accent-foreground hover:bg-accent/90"
        data-ocid="tx-empty-add-btn"
      >
        <Plus className="h-4 w-4 mr-1.5" />
        Add Transaction
      </Button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function TransactionsPage() {
  const { data: transactions = [], isLoading } = useTransactions();
  const categories = useCategoryNames();
  const addMutation = useAddTransaction();
  const editMutation = useEditTransaction();
  const deleteMutation = useDeleteTransaction();

  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Transaction | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<TransactionId | null>(null);

  // Sort most recent first, then filter by search
  const filtered = useMemo(() => {
    const sorted = [...transactions].sort((a, b) =>
      b.date.localeCompare(a.date),
    );
    if (!search.trim()) return sorted;
    const q = search.trim().toLowerCase();
    return sorted.filter(
      (t) =>
        (t.description ?? "").toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q),
    );
  }, [transactions, search]);

  function formatDate(dateStr: string) {
    const d = new Date(`${dateStr}T00:00:00`);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  async function handleAdd(input: TransactionInput) {
    await addMutation.mutateAsync(input);
    toast.success("Transaction added");
    setAddOpen(false);
  }

  async function handleEdit(input: TransactionInput) {
    if (!editTarget) return;
    await editMutation.mutateAsync({ id: editTarget.id, input });
    toast.success("Transaction updated");
    setEditTarget(null);
  }

  async function handleDelete() {
    if (deleteTarget === null) return;
    await deleteMutation.mutateAsync(deleteTarget);
    toast.success("Transaction deleted");
    setDeleteTarget(null);
  }

  const editFormValues: FormValues | undefined = editTarget
    ? {
        amount: String(Math.abs(editTarget.amount)),
        category: editTarget.category,
        date: editTarget.date,
        description: editTarget.description ?? "",
      }
    : undefined;

  return (
    <div className="flex flex-col gap-6 px-4 py-6 md:px-8 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground leading-tight">
            Transactions
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isLoading
              ? "Loading…"
              : `${transactions.length} transaction${transactions.length !== 1 ? "s" : ""} total`}
          </p>
        </div>
        <Button
          onClick={() => setAddOpen(true)}
          className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm self-start sm:self-auto"
          data-ocid="tx-add-btn"
        >
          <Plus className="h-4 w-4 mr-1.5" />
          Add Transaction
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search by description or category…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
          data-ocid="tx-search-input"
        />
      </div>

      {/* Transactions Card */}
      <div className="bg-card rounded-xl border border-border shadow-subtle overflow-hidden">
        {/* Table Header */}
        <div className="hidden sm:grid grid-cols-[120px_1fr_140px_120px_80px] items-center gap-2 px-6 py-3 bg-muted/40 border-b border-border">
          <span className="stat-label text-xs">Date</span>
          <span className="stat-label text-xs">Description</span>
          <span className="stat-label text-xs">Category</span>
          <span className="stat-label text-xs text-right">Amount</span>
          <span className="stat-label text-xs text-right">Actions</span>
        </div>

        {/* Content */}
        {isLoading ? (
          <TransactionTableSkeleton />
        ) : filtered.length === 0 && !search ? (
          <EmptyState onAdd={() => setAddOpen(true)} />
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="tx-no-results"
          >
            <Search className="h-8 w-8 text-muted-foreground mb-3" />
            <p className="font-medium text-foreground">No results found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try a different search term.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filtered.map((tx) => (
              <TransactionRow
                key={String(tx.id)}
                transaction={tx}
                onEdit={() => setEditTarget(tx)}
                onDelete={() => setDeleteTarget(tx.id)}
                formatDate={formatDate}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Dialog */}
      <TransactionFormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        mode="add"
        categories={categories}
        onSubmit={handleAdd}
        isSubmitting={addMutation.isPending}
      />

      {/* Edit Dialog */}
      <TransactionFormDialog
        key={editTarget ? String(editTarget.id) : "none"}
        open={editTarget !== null}
        onOpenChange={(v) => {
          if (!v) setEditTarget(null);
        }}
        mode="edit"
        initialValues={editFormValues}
        categories={categories}
        onSubmit={handleEdit}
        isSubmitting={editMutation.isPending}
      />

      {/* Delete Confirm */}
      <ConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(v) => {
          if (!v) setDeleteTarget(null);
        }}
        title="Delete Transaction"
        description="Are you sure you want to delete this transaction? This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        onConfirm={handleDelete}
      />
    </div>
  );
}

// ─── Row Component ────────────────────────────────────────────────────────────

interface RowProps {
  transaction: Transaction;
  onEdit: () => void;
  onDelete: () => void;
  formatDate: (d: string) => string;
}

function TransactionRow({
  transaction: tx,
  onEdit,
  onDelete,
  formatDate,
}: RowProps) {
  return (
    <div
      className="group flex flex-col sm:grid sm:grid-cols-[120px_1fr_140px_120px_80px] sm:items-center gap-1 sm:gap-2 px-6 py-4 hover:bg-muted/30 transition-colors duration-150"
      data-ocid="tx-row"
    >
      {/* Date */}
      <span className="text-xs text-muted-foreground tabular-nums shrink-0">
        {formatDate(tx.date)}
      </span>

      {/* Description */}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-medium text-foreground truncate">
          {tx.description ?? (
            <span className="text-muted-foreground italic">No description</span>
          )}
        </span>
        {/* Mobile category + amount row */}
        <div className="flex items-center gap-2 mt-1 sm:hidden">
          <CategoryBadge category={tx.category} size="sm" />
          <AmountDisplay amount={-tx.amount} size="sm" />
        </div>
      </div>

      {/* Category (desktop) */}
      <div className="hidden sm:block">
        <CategoryBadge category={tx.category} size="sm" />
      </div>

      {/* Amount (desktop) */}
      <div className="hidden sm:flex justify-end">
        <AmountDisplay amount={-tx.amount} size="sm" />
      </div>

      {/* Actions */}
      <div className="hidden sm:flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-foreground"
          onClick={onEdit}
          aria-label="Edit transaction"
          data-ocid="tx-edit-btn"
        >
          <Pencil className="h-3.5 w-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
          onClick={onDelete}
          aria-label="Delete transaction"
          data-ocid="tx-delete-btn"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </Button>
      </div>

      {/* Mobile actions */}
      <div className="flex sm:hidden items-center gap-2 mt-2">
        <Button
          variant="outline"
          size="sm"
          className="h-7 px-2.5 text-xs"
          onClick={onEdit}
          data-ocid="tx-edit-btn-mobile"
        >
          <Pencil className="h-3 w-3 mr-1" />
          Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-7 px-2.5 text-xs text-destructive hover:text-destructive"
          onClick={onDelete}
          data-ocid="tx-delete-btn-mobile"
        >
          <Trash2 className="h-3 w-3 mr-1" />
          Delete
        </Button>
      </div>
    </div>
  );
}

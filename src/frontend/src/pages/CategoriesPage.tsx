import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  FolderOpen,
  PlusCircle,
  Sparkles,
  Tag,
} from "lucide-react";
import { useState } from "react";
import { CategoryBadge } from "../components/CategoryBadge";
import { useAddCustomCategory, useCategories } from "../hooks/useCategories";
import { CATEGORY_COLORS, DEFAULT_CATEGORY_COLOR } from "../types";

// Color dot derived from category token classes
const COLOR_HUE_MAP: Record<string, string> = {
  Groceries: "bg-chart-1",
  Transport: "bg-chart-3",
  "Dining Out": "bg-chart-2",
  Utilities: "bg-chart-4",
  Shopping: "bg-muted-foreground",
  Subscriptions: "bg-chart-5",
  Entertainment: "bg-chart-2",
  Health: "bg-chart-4",
  Travel: "bg-chart-3",
  Other: "bg-muted-foreground",
};

function CategoryColorDot({ category }: { category: string }) {
  const dotClass = COLOR_HUE_MAP[category] ?? "bg-primary";
  return (
    <span
      className={cn(
        "inline-block h-3 w-3 rounded-full flex-shrink-0 opacity-80",
        dotClass,
      )}
      aria-hidden
    />
  );
}

function CategorySkeleton() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => (
        <div
          key={key}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-4"
        >
          <Skeleton className="h-3 w-3 rounded-full" />
          <Skeleton className="h-4 w-28 rounded" />
          <Skeleton className="ml-auto h-5 w-16 rounded-full" />
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 py-16 text-center"
      data-ocid="categories-empty"
    >
      <FolderOpen className="h-10 w-10 text-muted-foreground/50" />
      <p className="text-base font-medium text-foreground">No categories yet</p>
      <p className="text-sm text-muted-foreground">
        Add your first custom category below to get started.
      </p>
    </div>
  );
}

interface AddCategoryFormProps {
  existingNames: string[];
}

function AddCategoryForm({ existingNames }: AddCategoryFormProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const mutation = useAddCustomCategory();

  function validate(value: string): string | null {
    const trimmed = value.trim();
    if (!trimmed) return "Category name cannot be empty.";
    if (existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase()))
      return `"${trimmed}" already exists.`;
    return null;
  }

  function handleBlur() {
    if (name.trim()) setError(validate(name));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    const validationError = validate(trimmed);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    try {
      await mutation.mutateAsync(trimmed);
      setName("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError("Failed to add category. Please try again.");
    }
  }

  return (
    <Card className="shadow-subtle">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 font-display text-base">
          <PlusCircle className="h-4 w-4 text-primary" />
          Add Custom Category
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 sm:flex-row sm:items-end"
        >
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="category-name" className="text-sm font-medium">
              Category name
            </Label>
            <Input
              id="category-name"
              data-ocid="category-name-input"
              placeholder="e.g. Pet Care, Hobbies…"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(validate(e.target.value));
              }}
              onBlur={handleBlur}
              aria-describedby={error ? "category-name-error" : undefined}
              aria-invalid={!!error}
              maxLength={50}
              className={cn(
                "transition-colors duration-200",
                error && "border-destructive focus-visible:ring-destructive/30",
              )}
            />
            {error && (
              <p
                id="category-name-error"
                className="text-xs text-destructive"
                role="alert"
              >
                {error}
              </p>
            )}
          </div>
          <Button
            type="submit"
            data-ocid="add-category-submit"
            disabled={mutation.isPending || !name.trim()}
            className="gap-2 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0"
          >
            {mutation.isPending ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground/20 border-t-accent-foreground" />
                Adding…
              </span>
            ) : (
              <>
                <PlusCircle className="h-4 w-4" />
                Add Category
              </>
            )}
          </Button>
        </form>

        {success && (
          <output
            className="mt-3 flex items-center gap-2 rounded-lg bg-chart-4/10 px-3 py-2 text-sm text-chart-4"
            aria-live="polite"
          >
            <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
            Category added successfully!
          </output>
        )}
      </CardContent>
    </Card>
  );
}

export default function CategoriesPage() {
  const { data: categories, isLoading } = useCategories();

  const defaultCategories = categories?.filter((c) => c.isDefault) ?? [];
  const customCategories = categories?.filter((c) => !c.isDefault) ?? [];
  const allNames = categories?.map((c) => c.name) ?? [];

  return (
    <div className="space-y-8 p-6 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Categories
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Organize your spending with default and custom categories.
        </p>
      </div>

      {/* Add category form */}
      <AddCategoryForm existingNames={allNames} />

      {/* Category list */}
      <div className="space-y-6">
        {isLoading ? (
          <CategorySkeleton />
        ) : !categories || categories.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Default categories */}
            {defaultCategories.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                    Default Categories
                  </h2>
                  <Badge variant="secondary" className="text-xs">
                    {defaultCategories.length}
                  </Badge>
                </div>
                <div
                  className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                  data-ocid="default-categories-list"
                >
                  {defaultCategories.map((cat) => (
                    <div
                      key={cat.name}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-subtle transition-smooth hover:shadow-md",
                        CATEGORY_COLORS[cat.name]
                          ? "border-border/60"
                          : "border-border",
                      )}
                    >
                      <CategoryColorDot category={cat.name} />
                      <span className="flex-1 truncate text-sm font-medium text-foreground min-w-0">
                        {cat.name}
                      </span>
                      <CategoryBadge category={cat.name} size="sm" />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Custom categories */}
            {customCategories.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-muted-foreground" />
                  <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide">
                    Custom Categories
                  </h2>
                  <Badge variant="secondary" className="text-xs">
                    {customCategories.length}
                  </Badge>
                </div>
                <div
                  className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                  data-ocid="custom-categories-list"
                >
                  {customCategories.map((cat) => (
                    <div
                      key={cat.name}
                      className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-subtle transition-smooth hover:shadow-md"
                    >
                      <span
                        className="inline-block h-3 w-3 rounded-full flex-shrink-0 bg-muted-foreground/40"
                        aria-hidden
                      />
                      <span className="flex-1 truncate text-sm font-medium text-foreground min-w-0">
                        {cat.name}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
                          DEFAULT_CATEGORY_COLOR,
                        )}
                      >
                        Custom
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}

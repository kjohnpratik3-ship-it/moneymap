import { c as createLucideIcon, j as jsxRuntimeExports, S as Slot, f as cn, m as cva, n as Tag, r as reactExports, B as Button } from "./index-CJfSzp4n.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-DCiPvm2K.js";
import { a as useCategories, b as useAddCustomCategory, L as Label, I as Input } from "./useCategories-YXQCtRd5.js";
import { C as CategoryBadge, d as CATEGORY_COLORS, S as Skeleton, D as DEFAULT_CATEGORY_COLOR } from "./backend-Dbamurzm.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
      key: "usdka0"
    }
  ]
];
const FolderOpen = createLucideIcon("folder-open", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const COLOR_HUE_MAP = {
  Groceries: "bg-chart-1",
  Transport: "bg-chart-3",
  "Dining Out": "bg-chart-2",
  Utilities: "bg-chart-4",
  Shopping: "bg-muted-foreground",
  Subscriptions: "bg-chart-5",
  Entertainment: "bg-chart-2",
  Health: "bg-chart-4",
  Travel: "bg-chart-3",
  Other: "bg-muted-foreground"
};
function CategoryColorDot({ category }) {
  const dotClass = COLOR_HUE_MAP[category] ?? "bg-primary";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-block h-3 w-3 rounded-full flex-shrink-0 opacity-80",
        dotClass
      ),
      "aria-hidden": true
    }
  );
}
function CategorySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3", children: Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((key) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 rounded-xl border border-border bg-card p-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-3 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28 rounded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "ml-auto h-5 w-16 rounded-full" })
      ]
    },
    key
  )) });
}
function EmptyState() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-muted/30 py-16 text-center",
      "data-ocid": "categories-empty",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(FolderOpen, { className: "h-10 w-10 text-muted-foreground/50" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-medium text-foreground", children: "No categories yet" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Add your first custom category below to get started." })
      ]
    }
  );
}
function AddCategoryForm({ existingNames }) {
  const [name, setName] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const [success, setSuccess] = reactExports.useState(false);
  const mutation = useAddCustomCategory();
  function validate(value) {
    const trimmed = value.trim();
    if (!trimmed) return "Category name cannot be empty.";
    if (existingNames.some((n) => n.toLowerCase() === trimmed.toLowerCase()))
      return `"${trimmed}" already exists.`;
    return null;
  }
  function handleBlur() {
    if (name.trim()) setError(validate(name));
  }
  async function handleSubmit(e) {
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
      setTimeout(() => setSuccess(false), 3e3);
    } catch {
      setError("Failed to add category. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "shadow-subtle", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "flex items-center gap-2 font-display text-base", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4 text-primary" }),
      "Add Custom Category"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleSubmit,
          className: "flex flex-col gap-4 sm:flex-row sm:items-end",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "category-name", className: "text-sm font-medium", children: "Category name" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "category-name",
                  "data-ocid": "category-name-input",
                  placeholder: "e.g. Pet Care, Hobbies…",
                  value: name,
                  onChange: (e) => {
                    setName(e.target.value);
                    if (error) setError(validate(e.target.value));
                  },
                  onBlur: handleBlur,
                  "aria-describedby": error ? "category-name-error" : void 0,
                  "aria-invalid": !!error,
                  maxLength: 50,
                  className: cn(
                    "transition-colors duration-200",
                    error && "border-destructive focus-visible:ring-destructive/30"
                  )
                }
              ),
              error && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  id: "category-name-error",
                  className: "text-xs text-destructive",
                  role: "alert",
                  children: error
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                "data-ocid": "add-category-submit",
                disabled: mutation.isPending || !name.trim(),
                className: "gap-2 bg-accent text-accent-foreground hover:bg-accent/90 shrink-0",
                children: mutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 animate-spin rounded-full border-2 border-accent-foreground/20 border-t-accent-foreground" }),
                  "Adding…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                  "Add Category"
                ] })
              }
            )
          ]
        }
      ),
      success && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "output",
        {
          className: "mt-3 flex items-center gap-2 rounded-lg bg-chart-4/10 px-3 py-2 text-sm text-chart-4",
          "aria-live": "polite",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 flex-shrink-0" }),
            "Category added successfully!"
          ]
        }
      )
    ] })
  ] });
}
function CategoriesPage() {
  const { data: categories, isLoading } = useCategories();
  const defaultCategories = (categories == null ? void 0 : categories.filter((c) => c.isDefault)) ?? [];
  const customCategories = (categories == null ? void 0 : categories.filter((c) => !c.isDefault)) ?? [];
  const allNames = (categories == null ? void 0 : categories.map((c) => c.name)) ?? [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8 p-6 max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Categories" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Organize your spending with default and custom categories." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AddCategoryForm, { existingNames: allNames }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySkeleton, {}) : !categories || categories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      defaultCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Default Categories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: defaultCategories.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3",
            "data-ocid": "default-categories-list",
            children: defaultCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: cn(
                  "flex items-center gap-3 rounded-xl border bg-card px-4 py-3 shadow-subtle transition-smooth hover:shadow-md",
                  CATEGORY_COLORS[cat.name] ? "border-border/60" : "border-border"
                ),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryColorDot, { category: cat.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-sm font-medium text-foreground min-w-0", children: cat.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryBadge, { category: cat.name, size: "sm" })
                ]
              },
              cat.name
            ))
          }
        )
      ] }),
      customCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide", children: "Custom Categories" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: customCategories.length })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3",
            "data-ocid": "custom-categories-list",
            children: customCategories.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-subtle transition-smooth hover:shadow-md",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "inline-block h-3 w-3 rounded-full flex-shrink-0 bg-muted-foreground/40",
                      "aria-hidden": true
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 truncate text-sm font-medium text-foreground min-w-0", children: cat.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: cn(
                        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium",
                        DEFAULT_CATEGORY_COLOR
                      ),
                      children: "Custom"
                    }
                  )
                ]
              },
              cat.name
            ))
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  CategoriesPage as default
};

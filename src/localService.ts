// src/localService.ts
export interface Expense {
  id: string;
  amount: number;
  category: string; // category id or name
  description: string; // ghi chú
  type: "expense" | "income";
  date: string; // ISO
  
}

export interface User {
  email: string;
  password: string;
}

export interface Category {
  id: string;
  name: string;
}

const USERS_KEY = "pm_users";
const CURRENT_USER_KEY = "pm_currentUser"; // store email string
const EXPENSES_PREFIX = "pm_expenses_";
const CATEGORIES_PREFIX = "pm_categories_"; // per user
const BUDGET_PREFIX = "pm_budget_"; // per user per month: pm_budget_${email}_${YYYY-MM}

function safeParse<T>(v: string | null, fallback: T): T {
  try {
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function monthKey(email: string, isoDate?: string) {
  const d = isoDate ? new Date(isoDate) : new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${BUDGET_PREFIX}${email}_${yyyy}-${mm}`;
}

export const LocalService = {
  // Helpers
  generateId() {
    return Math.random().toString(36).substring(2, 10);
  },

  // Users
  getUsers(): User[] {
    return safeParse<User[]>(localStorage.getItem(USERS_KEY), []);
  },

  saveUsers(users: User[]) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  getCurrentUserEmail(): string | null {
    return localStorage.getItem(CURRENT_USER_KEY);
  },

  setCurrentUserEmail(email: string | null) {
    if (email) localStorage.setItem(CURRENT_USER_KEY, email);
    else localStorage.removeItem(CURRENT_USER_KEY);
  },

  // Categories (per user)
  getCategories(email: string): Category[] {
    return safeParse<Category[]>(localStorage.getItem(CATEGORIES_PREFIX + email), []);
  },

  saveCategories(email: string, cats: Category[]) {
    localStorage.setItem(CATEGORIES_PREFIX + email, JSON.stringify(cats));
  },

  addCategory(email: string, name: string) {
    const cats = this.getCategories(email);
    const id = this.generateId();
    const cat = { id, name };
    cats.push(cat);
    this.saveCategories(email, cats);
    return cat;
  },

  updateCategory(email: string, id: string, name: string) {
    const cats = this.getCategories(email).map((c) => (c.id === id ? { ...c, name } : c));
    this.saveCategories(email, cats);
  },

  deleteCategory(email: string, id: string) {
    const cats = this.getCategories(email).filter((c) => c.id !== id);
    this.saveCategories(email, cats);
    // Optionally: keep expenses referencing deleted category as-is (name lost). 
  },

  // Expenses
  getExpenses(email: string): Expense[] {
    return safeParse<Expense[]>(localStorage.getItem(EXPENSES_PREFIX + email), []);
  },

  saveExpenses(email: string, expenses: Expense[]) {
    localStorage.setItem(EXPENSES_PREFIX + email, JSON.stringify(expenses));
  },

  addExpense(email: string, expense: Omit<Expense, "id">) {
    const id = this.generateId();
    const ex: Expense = { ...expense, id };
    const list = [ex, ...this.getExpenses(email)];
    this.saveExpenses(email, list);
    return ex;
  },

  updateExpense(email: string, id: string, patch: Partial<Expense>) {
    const list = this.getExpenses(email).map((e) => (e.id === id ? { ...e, ...patch } : e));
    this.saveExpenses(email, list);
    return list.find((e) => e.id === id) || null;
  },

  deleteExpense(email: string, id: string) {
    const list = this.getExpenses(email).filter((e) => e.id !== id);
    this.saveExpenses(email, list);
  },

  // Budget per month (YYYY-MM)
  getBudgetForMonth(email: string, isoDate?: string): number | null {
    const key = monthKey(email, isoDate);
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const n = Number(raw);
    return Number.isNaN(n) ? null : n;
  },

  setBudgetForMonth(email: string, amount: number, isoDate?: string) {
    const key = monthKey(email, isoDate);
    localStorage.setItem(key, String(amount));
  },

  // Queries / reports
  getExpensesByMonth(email: string, yyyy_mm: string): Expense[] {
    // yyyy_mm format "YYYY-MM"
    const all = this.getExpenses(email);
    return all.filter((e) => e.date.startsWith(yyyy_mm));
  },

  // Return summary for given month: total per category and total amount
  summaryByCategoryForMonth(email: string, yyyy_mm: string) {
    const list = this.getExpensesByMonth(email, yyyy_mm);
    const totals: Record<string, number> = {};
    list.forEach((e) => {
      const key = e.category || "Other";
      totals[key] = (totals[key] || 0) + e.amount;
    });
    return { totals, totalAmount: list.reduce((s, e) => s + e.amount, 0) };
  },

  // Yearly stats: for a given year return for each month {month, totalSpent, budget, over}
  yearlySummary(email: string, year: number) {
    const res: Array<{ month: string; totalSpent: number; budget: number | null; over: number }> = [];
    for (let m = 1; m <= 12; m++) {
      const mm = String(m).padStart(2, "0");
      const yyyy_mm = `${year}-${mm}`;
      const spent = this.getExpensesByMonth(email, yyyy_mm).reduce((s, e) => s + e.amount, 0);
      const budget = this.getBudgetForMonth(email, `${year}-${mm}`);
      const over = budget !== null ? Math.max(0, spent - budget) : 0;
      res.push({ month: yyyy_mm, totalSpent: spent, budget, over });
    }
    return res;
  },

  // Utility: ensure default categories exist for new users
  ensureDefaultCategories(email: string) {
    const cur = this.getCategories(email);
    if (cur.length === 0) {
      const defaults = [
        { id: this.generateId(), name: "Ăn uống" },
        { id: this.generateId(), name: "Mua sắm" },
        { id: this.generateId(), name: "Giải trí" },
        { id: this.generateId(), name: "Khác" },
      ];
      this.saveCategories(email, defaults);
    }
  },
};

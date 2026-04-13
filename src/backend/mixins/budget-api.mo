import Types "../types/budget";
import BudgetLib "../lib/budget";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

mixin (state : BudgetLib.State) {

  /// Add a new spending transaction for the authenticated user.
  public shared ({ caller }) func addTransaction(
    input : Types.TransactionInput
  ) : async Types.Transaction {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.addTransaction(state, caller, input);
  };

  /// Edit an existing transaction by ID. Returns null if not found or unauthorized.
  public shared ({ caller }) func editTransaction(
    id : Types.TransactionId,
    input : Types.TransactionInput,
  ) : async ?Types.Transaction {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.editTransaction(state, caller, id, input);
  };

  /// Delete a transaction by ID. Returns true if deleted, false if not found or unauthorized.
  public shared ({ caller }) func deleteTransaction(
    id : Types.TransactionId
  ) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.deleteTransaction(state, caller, id);
  };

  /// Get all transactions for the authenticated user.
  public shared query ({ caller }) func getTransactions() : async [Types.Transaction] {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.getTransactions(state, caller);
  };

  /// Get transactions filtered by month and year (1-based month).
  public shared query ({ caller }) func getTransactionsByMonth(
    year : Nat,
    month : Nat,
  ) : async [Types.Transaction] {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.getTransactionsByMonth(state, caller, year, month);
  };

  /// Get all categories for the authenticated user (defaults + custom).
  public shared query ({ caller }) func getCategories() : async [Types.Category] {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.getCategories(state, caller);
  };

  /// Add a custom category for the authenticated user.
  public shared ({ caller }) func addCustomCategory(name : Text) : async Bool {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.addCustomCategory(state, caller, name);
  };

  /// Get monthly summary: total spending and per-category breakdown.
  public shared query ({ caller }) func getMonthlySummary(
    year : Nat,
    month : Nat,
  ) : async Types.MonthlySummary {
    if (caller.isAnonymous()) Runtime.trap("Anonymous caller not allowed");
    BudgetLib.getMonthlySummary(state, caller, year, month);
  };

};

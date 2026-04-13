import Types "../types/budget";
import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  public type State = {
    transactions : Map.Map<Types.TransactionId, Types.Transaction>;
    customCategories : Map.Map<Types.UserId, List.List<Text>>;
    var nextId : Types.TransactionId;
  };

  public let DEFAULT_CATEGORIES : [Text] = [
    "Food",
    "Transport",
    "Entertainment",
    "Utilities",
    "Healthcare",
    "Other",
  ];

  public func newState() : State {
    {
      transactions = Map.empty<Types.TransactionId, Types.Transaction>();
      customCategories = Map.empty<Types.UserId, List.List<Text>>();
      var nextId = 0;
    };
  };

  public func addTransaction(
    state : State,
    owner : Types.UserId,
    input : Types.TransactionInput,
  ) : Types.Transaction {
    let id = state.nextId;
    state.nextId += 1;
    let tx : Types.Transaction = {
      id;
      owner;
      amount = input.amount;
      category = input.category;
      date = input.date;
      description = input.description;
      createdAt = Time.now();
    };
    state.transactions.add(id, tx);
    tx;
  };

  public func editTransaction(
    state : State,
    owner : Types.UserId,
    id : Types.TransactionId,
    input : Types.TransactionInput,
  ) : ?Types.Transaction {
    switch (state.transactions.get(id)) {
      case null null;
      case (?existing) {
        if (not Principal.equal(existing.owner, owner)) {
          null;
        } else {
          let updated : Types.Transaction = {
            existing with
            amount = input.amount;
            category = input.category;
            date = input.date;
            description = input.description;
          };
          state.transactions.add(id, updated);
          ?updated;
        };
      };
    };
  };

  public func deleteTransaction(
    state : State,
    owner : Types.UserId,
    id : Types.TransactionId,
  ) : Bool {
    switch (state.transactions.get(id)) {
      case null false;
      case (?existing) {
        if (not Principal.equal(existing.owner, owner)) {
          false;
        } else {
          state.transactions.remove(id);
          true;
        };
      };
    };
  };

  public func getTransactions(
    state : State,
    owner : Types.UserId,
  ) : [Types.Transaction] {
    let filtered = state.transactions.values()
      |> _.toArray()
      |> _.filter(func(tx : Types.Transaction) : Bool {
        Principal.equal(tx.owner, owner)
      });
    // Sort most recent first by createdAt (descending)
    filtered.sort(func(a : Types.Transaction, b : Types.Transaction) : { #less; #equal; #greater } {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal
    });
  };

  // Parse year and month from ISO date string "YYYY-MM-DD"
  func matchesYearMonth(date : Text, year : Nat, month : Nat) : Bool {
    let parts = date.split(#char '-');
    let partsArr = parts.toArray();
    if (partsArr.size() < 2) return false;
    let yearMatch = switch (partsArr[0].toNat()) {
      case (?y) y == year;
      case null false;
    };
    if (not yearMatch) return false;
    switch (partsArr[1].toNat()) {
      case (?m) m == month;
      case null false;
    };
  };

  public func getTransactionsByMonth(
    state : State,
    owner : Types.UserId,
    year : Nat,
    month : Nat,
  ) : [Types.Transaction] {
    let filtered = state.transactions.values()
      |> _.toArray()
      |> _.filter(func(tx : Types.Transaction) : Bool {
        Principal.equal(tx.owner, owner) and matchesYearMonth(tx.date, year, month)
      });
    filtered.sort(func(a : Types.Transaction, b : Types.Transaction) : { #less; #equal; #greater } {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal
    });
  };

  public func getCategories(
    state : State,
    owner : Types.UserId,
  ) : [Types.Category] {
    let defaults = DEFAULT_CATEGORIES.map(
      func(name) = { name; isDefault = true },
    );
    let customs : [Types.Category] = switch (state.customCategories.get(owner)) {
      case null [];
      case (?list) {
        list.toArray()
        |> _.map<Text, Types.Category>(func(name) = { name; isDefault = false })
      };
    };
    defaults.concat(customs);
  };

  public func addCustomCategory(
    state : State,
    owner : Types.UserId,
    name : Text,
  ) : Bool {
    // Reject duplicates against defaults
    let isDefault = DEFAULT_CATEGORIES.find<Text>(func(d) = d == name) != null;
    if (isDefault) return false;

    let list = switch (state.customCategories.get(owner)) {
      case null {
        let newList = List.empty<Text>();
        state.customCategories.add(owner, newList);
        newList;
      };
      case (?existing) existing;
    };

    // Reject duplicates within custom categories
    let alreadyExists = list.find(func(c : Text) : Bool { c == name }) != null;
    if (alreadyExists) return false;

    list.add(name);
    true;
  };

  public func getMonthlySummary(
    state : State,
    owner : Types.UserId,
    year : Nat,
    month : Nat,
  ) : Types.MonthlySummary {
    let txs = getTransactionsByMonth(state, owner, year, month);

    let totalSpending = txs.foldLeft(
      0.0, func(acc, tx) = acc + tx.amount,
    );

    // Build per-category totals using a Map
    let categoryTotals = Map.empty<Text, Float>();
    for (tx in txs.values()) {
      let prev = switch (categoryTotals.get(tx.category)) {
        case null 0.0;
        case (?v) v;
      };
      categoryTotals.add(tx.category, prev + tx.amount);
    };

    let breakdown : [Types.CategoryBreakdown] = categoryTotals.entries()
      |> _.toArray()
      |> _.map<(Text, Float), Types.CategoryBreakdown>(
          func((cat, total)) {
            let percentage = if (totalSpending == 0.0) 0.0
              else (total / totalSpending) * 100.0;
            { category = cat; total; percentage };
          },
        );

    {
      year;
      month;
      totalSpending;
      breakdown;
    };
  };
};

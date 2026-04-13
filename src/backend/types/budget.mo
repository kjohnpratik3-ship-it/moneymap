import Common "common";

module {
  public type UserId = Common.UserId;
  public type TransactionId = Common.TransactionId;
  public type Timestamp = Common.Timestamp;

  public type Transaction = {
    id : TransactionId;
    owner : UserId;
    amount : Float;
    category : Text;
    date : Text; // ISO date string e.g. "2024-01-15"
    description : ?Text;
    createdAt : Timestamp;
  };

  public type TransactionInput = {
    amount : Float;
    category : Text;
    date : Text;
    description : ?Text;
  };

  public type Category = {
    name : Text;
    isDefault : Bool;
  };

  public type CategoryBreakdown = {
    category : Text;
    total : Float;
    percentage : Float;
  };

  public type MonthlySummary = {
    year : Nat;
    month : Nat;
    totalSpending : Float;
    breakdown : [CategoryBreakdown];
  };
};

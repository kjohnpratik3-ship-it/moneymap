import BudgetLib "lib/budget";
import BudgetApi "mixins/budget-api";

actor {
  let budgetState = BudgetLib.newState();
  include BudgetApi(budgetState);
};

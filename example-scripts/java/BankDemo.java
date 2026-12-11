import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

/**
 * BankDemo.java
 *
 * A small object-oriented banking demo:
 *   - an abstract Account base class
 *   - SavingsAccount with monthly interest
 *   - CheckingAccount with a per-withdrawal fee, an overdraft limit
 *     and a monthly maintenance fee
 *
 * Compile & run:
 *   javac BankDemo.java
 *   java BankDemo
 */
public class BankDemo {
    public static void main(String[] args) {
        SavingsAccount savings = new SavingsAccount("Ada Lovelace", "S-1001", 100_000, 0.03);
        CheckingAccount checking = new CheckingAccount("Ada Lovelace", "C-2001", 50_000, 900, 20_000);

        savings.applyMonthlyInterest();
        checking.withdraw(45_000); // $450.00 + $0.25 fee
        checking.withdraw(10_000); // dips into the overdraft
        checking.withdraw(20_000); // declined: would exceed the overdraft limit
        checking.chargeMonthlyFee();
        savings.deposit(25_000);

        List<Account> accounts = new ArrayList<>();
        accounts.add(savings);
        accounts.add(checking);
        accounts.forEach(Account::printStatement);
    }
}

abstract class Account {
    private final String owner;
    private final String number;
    protected long balanceCents;
    private final List<String> history = new ArrayList<>();

    protected Account(String owner, String number, long openingBalanceCents) {
        this.owner = owner;
        this.number = number;
        this.balanceCents = openingBalanceCents;
    }

    public abstract String type();

    /** Extra fee charged on each withdrawal; subclasses decide. */
    protected long withdrawalFeeCents() {
        return 0;
    }

    /** How far below zero the balance may go. */
    protected long overdraftLimitCents() {
        return 0;
    }

    public void deposit(long cents) {
        if (cents <= 0) throw new IllegalArgumentException("deposit must be positive");
        adjust(cents, "deposit");
    }

    public boolean withdraw(long cents) {
        if (cents <= 0) throw new IllegalArgumentException("withdrawal must be positive");
        long total = cents + withdrawalFeeCents();
        if (balanceCents - total < -overdraftLimitCents()) {
            history.add(String.format("DECLINED  withdrawal of %s", money(cents)));
            return false;
        }
        adjust(-cents, "withdraw");
        if (withdrawalFeeCents() > 0) {
            adjust(-withdrawalFeeCents(), "fee");
        }
        return true;
    }

    protected void adjust(long cents, String description) {
        balanceCents += cents;
        history.add(String.format("%-9s %s%s", description, cents >= 0 ? "+" : "-", money(Math.abs(cents))));
    }

    public void printStatement() {
        System.out.printf("%n%s account %s (%s)%n", type(), number, owner);
        for (String line : history) {
            System.out.println("  " + line);
        }
        System.out.printf("  balance: %s%n", money(balanceCents));
    }

    protected static String money(long cents) {
        return String.format(Locale.US, "$%,.2f", cents / 100.0);
    }
}

class SavingsAccount extends Account {
    private final double annualRate;

    SavingsAccount(String owner, String number, long openingBalanceCents, double annualRate) {
        super(owner, number, openingBalanceCents);
        this.annualRate = annualRate;
    }

    @Override
    public String type() {
        return "Savings";
    }

    public void applyMonthlyInterest() {
        long interest = Math.round(balanceCents * annualRate / 12);
        adjust(interest, "interest");
    }
}

class CheckingAccount extends Account {
    private final long monthlyFeeCents;
    private final long overdraftLimit;

    CheckingAccount(String owner, String number, long openingBalanceCents,
                    long monthlyFeeCents, long overdraftLimit) {
        super(owner, number, openingBalanceCents);
        this.monthlyFeeCents = monthlyFeeCents;
        this.overdraftLimit = overdraftLimit;
    }

    @Override
    public String type() {
        return "Checking";
    }

    @Override
    protected long withdrawalFeeCents() {
        return 25;
    }

    @Override
    protected long overdraftLimitCents() {
        return overdraftLimit;
    }

    public void chargeMonthlyFee() {
        adjust(-monthlyFeeCents, "fee");
    }
}

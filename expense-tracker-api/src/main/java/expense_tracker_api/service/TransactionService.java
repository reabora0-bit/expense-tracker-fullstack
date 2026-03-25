package expense_tracker_api.service;

import expense_tracker_api.entity.Transaction;
import expense_tracker_api.repository.TransactionRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public Transaction addTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    public List<Transaction> getTransactionsByUserId(Integer userId) {
        return transactionRepository.findByUserId(userId);
    }

    public double calculateBalance(Integer userId) {
        List<Transaction> transactions = transactionRepository.findByUserId(userId);

        double income = 0;
        double expense = 0;

        for (Transaction transaction : transactions) {
            if ("income".equalsIgnoreCase(transaction.getTransactionType())) {
                income += transaction.getAmount();
            } else if ("expense".equalsIgnoreCase(transaction.getTransactionType())) {
                expense += transaction.getAmount();
            }
        }

        return income - expense;
    }
}
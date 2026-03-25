package expense_tracker_api.controller;

import expense_tracker_api.entity.Transaction;
import expense_tracker_api.service.TransactionService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping
    public Transaction addTransaction(@RequestBody Transaction transaction) {
        return transactionService.addTransaction(transaction);
    }

    @GetMapping("/user/{userId}")
    public List<Transaction> getTransactionsByUserId(@PathVariable Integer userId) {
        return transactionService.getTransactionsByUserId(userId);
    }

    @GetMapping("/balance/{userId}")
    public double getBalance(@PathVariable Integer userId) {
        return transactionService.calculateBalance(userId);
    }
}
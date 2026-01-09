package com.expense.tracker.controller;

import com.expense.tracker.model.Expense;
import com.expense.tracker.model.User;
import com.expense.tracker.service.ExpenseService;
import com.expense.tracker.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin(origins = "*") // In production, be more specific or remove if serving static
public class ExpenseController {

    @Autowired
    private ExpenseService expenseService;

    @Autowired
    private UserService userService;

    private User getAuthenticatedUser(UserDetails userDetails) {
        return userService.findByUsername(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public List<Expense> getAllExpenses(@AuthenticationPrincipal UserDetails userDetails) {
        return expenseService.getAllExpenses(getAuthenticatedUser(userDetails));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return expenseService.getExpenseById(id, getAuthenticatedUser(userDetails))
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Expense createExpense(@Valid @RequestBody Expense expense,
            @AuthenticationPrincipal UserDetails userDetails) {
        return expenseService.createExpense(expense, getAuthenticatedUser(userDetails));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable Long id, @Valid @RequestBody Expense expenseDetails,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            Expense updatedExpense = expenseService.updateExpense(id, expenseDetails,
                    getAuthenticatedUser(userDetails));
            return ResponseEntity.ok(updatedExpense);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id, @AuthenticationPrincipal UserDetails userDetails) {
        expenseService.deleteExpense(id, getAuthenticatedUser(userDetails));
        return ResponseEntity.ok().build();
    }

    @GetMapping("/category/{category}")
    public List<Expense> getExpensesByCategory(@PathVariable String category,
            @AuthenticationPrincipal UserDetails userDetails) {
        return expenseService.getExpensesByCategory(category, getAuthenticatedUser(userDetails));
    }

    @GetMapping("/report")
    public List<Expense> getExpensesByDateRange(
            @RequestParam("startDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam("endDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @AuthenticationPrincipal UserDetails userDetails) {
        return expenseService.getExpensesByDateRange(startDate, endDate, getAuthenticatedUser(userDetails));
    }
}

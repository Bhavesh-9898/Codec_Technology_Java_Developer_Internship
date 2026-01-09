const API_URL = '/api/expenses';

document.addEventListener('DOMContentLoaded', () => {
    // Add logout button if not present
    if (!document.getElementById('logoutBtn')) {
        const header = document.querySelector('header');
        const logoutBtn = document.createElement('a');
        logoutBtn.href = '/api/auth/logout';
        logoutBtn.id = 'logoutBtn';
        logoutBtn.textContent = 'Logout';
        logoutBtn.className = 'btn-primary'; // Re-use class or add new style
        logoutBtn.style.padding = '0.5rem 1rem';
        logoutBtn.style.fontSize = '0.8rem';
        logoutBtn.style.marginTop = '1rem';
        logoutBtn.style.display = 'inline-block';
        header.appendChild(logoutBtn);
    }

    fetchExpenses();

    // Set default date to today
    document.getElementById('date').valueAsDate = new Date();

    const form = document.getElementById('expenseForm');
    form.addEventListener('submit', handleFormSubmit);

    // Filter event listener
    document.getElementById('filterCategory').addEventListener('change', (e) => {
        fetchExpenses(e.target.value);
    });
});


async function fetchExpenses(category = 'All') {
    let url = API_URL;
    if (category !== 'All') {
        url = `${API_URL}/category/${category}`;
    }

    try {
        const response = await fetch(url);
        if (response.status === 401 || response.status === 403) {
            window.location.href = '/login.html';
            return;
        }
        const expenses = await response.json();
        renderExpenses(expenses);
        updateTotal(expenses);
    } catch (error) {
        console.error('Error fetching expenses:', error);
    }
}

function renderExpenses(expenses) {
    const list = document.getElementById('expenseList');
    list.innerHTML = '';

    // Sort by date descending
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    expenses.forEach(expense => {
        const li = document.createElement('li');
        li.className = 'expense-item';
        li.innerHTML = `
            <div class="expense-info">
                <h3>${expense.description}</h3>
                <div class="expense-meta">
                    <span class="category-tag">${expense.category}</span>
                    <span class="date-tag">${formatDate(expense.date)}</span>
                </div>
            </div>
            <div class="expense-amount">
                <span>- ₹${expense.amount.toFixed(2)}</span>
                <button class="delete-btn" onclick="deleteExpense(${expense.id})" title="Delete">&times;</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function updateTotal(expenses) {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    document.getElementById('totalAmount').textContent = `₹${total.toFixed(2)}`;
}

async function handleFormSubmit(e) {
    e.preventDefault();

    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    const expense = { description, amount, category, date };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(expense)
        });

        if (response.status === 401 || response.status === 403) {
            window.location.href = '/login.html';
            return;
        }

        if (response.ok) {
            document.getElementById('expenseForm').reset();
            document.getElementById('date').valueAsDate = new Date(); // Reset date to today
            document.getElementById('date').valueAsDate = new Date(); // Reset date to today
            // Refresh list based on current filter or reset filter
            const currentFilter = document.getElementById('filterCategory').value;
            fetchExpenses(currentFilter);
        } else {
            console.error('Failed to add expense');
        }
    } catch (error) {
        console.error('Error adding expense:', error);
    }
}

async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            const currentFilter = document.getElementById('filterCategory').value;
            fetchExpenses(currentFilter);
        } else {
            console.error('Failed to delete expense');
        }
    } catch (error) {
        console.error('Error deleting expense:', error);
    }
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

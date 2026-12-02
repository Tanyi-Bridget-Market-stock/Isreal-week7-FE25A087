
# Week 8 - Bug Report

## Bug 1: Low-stock calculation

**Problem:**
Products whose quantity was exactly equal to their minimum stock level were missing from the low-stock list.

**Cause:**
The condition used `<` instead of `<=`.

**Fix:**
Changed:
`product.quantity < product.minQuantity`

To:
`product.quantity <= product.minQuantity`

**Testing:**
Sugar (quantity 5, minimum 5) now appears in the low-stock list.
Rice (quantity 2, minimum 5) also appears.

**Status:** Fixed and tested.

## Bug 2: Customer credit balance

**Problem:**
The customer's balance did not increase after a credit sale.

**Cause:**
The balance was assigned to itself instead of adding the new purchase amount.

**Fix:**
Changed:
customer.balance = customer.balance;

To:
customer.balance += amount;

**Testing:**
Previous balance: 4,500 FCFA.
Credit purchase: 2,000 FCFA.
New balance: 6,500 FCFA.

**Status:** Fixed and tested.


## Bug 3: Daily profit calculation

**Problem:**
The program calculated total sales instead of actual profit.

**Cause:**
It used the selling price without subtracting the buying cost.

**Fix:**
Changed the calculation to:

profit += item.quantity * (item.unitPrice - item.unitCost);

**Testing:**
Sugar profit: 600 FCFA.
Rice profit: 600 FCFA.
Total profit: 1,200 FCFA.

**Status:** Fixed and tested.

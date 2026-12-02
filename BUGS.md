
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

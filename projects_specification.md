# **🥇 Project Specification: Personal Finance & Budget Tracker**

## **1\. Project Overview**

**Project Name**: Personal Finance & Budget Tracker  
**Purpose**: Portfolio project (Fresh Graduate – Web / Fullstack)  
**Tech Stack**:

- Next.js (App Router)
- Supabase (Auth \+ PostgreSQL)
- Tailwind CSS
- Recharts (data visualization)

**Project Philosophy**:

- Simple but production-minded
- Focus on problem-solving, not feature overload
- Clean architecture & readable code

---

## **2\. Problem Statement**

Many students and fresh graduates struggle to track their daily income and expenses consistently. As a result, they often lack awareness of their monthly financial condition and spending patterns.

Existing finance apps are often too complex, overloaded with features, or designed for advanced users.

---

## **3\. Proposed Solution**

A web-based personal finance tracker that allows users to:

- Record daily income and expenses
- Categorize transactions
- View monthly financial summaries
- Understand spending behavior through simple charts

The application prioritizes clarity, usability, and speed over feature complexity.

---

## **4\. Target Users**

- University students
- Fresh graduates
- Early-career professionals

---

## **5\. Core Features (Scope Locked)**

### **5.1 Authentication**

- User registration
- User login
- Session handling via Supabase Auth

### **5.2 Transaction Management**

- Add income or expense
- Edit transaction
- Delete transaction
- View transaction list (table)

### **5.3 Category Management**

- Create custom categories
- Categories are user-specific
- Category type: income or expense

### **5.4 Dashboard & Summary**

- Monthly total income
- Monthly total expense
- Balance calculation
- Chart: income vs expense

---

## **6\. Out of Scope (Explicitly Excluded)**

- Multi-currency support
- Budget planning system
- Sharing or collaboration
- Role-based access control
- Notifications

---

## **7\. Data Model (Supabase – PostgreSQL)**

### **7.1 Users**

Handled by Supabase Auth

### **7.2 Categories Table**

| Field      | Type      | Description             |
| ---------- | --------- | ----------------------- |
| id         | uuid      | Primary key             |
| user_id    | uuid      | Reference to auth.users |
| name       | text      | Category name           |
| type       | text      | income / expense        |
| created_at | timestamp | Auto-generated          |

### **7.3 Transactions Table**

| Field       | Type      | Description             |
| ----------- | --------- | ----------------------- |
| id          | uuid      | Primary key             |
| user_id     | uuid      | Reference to auth.users |
| category_id | uuid      | Reference to categories |
| amount      | numeric   | Transaction value       |
| type        | text      | income / expense        |
| date        | date      | Transaction date        |
| note        | text      | Optional note           |
| created_at  | timestamp | Auto-generated          |

---

## **8\. Application Pages & Routing (Next.js App Router)**

/  
/login  
/register  
/dashboard  
/dashboard/transactions  
/dashboard/categories

### **8.1 Landing Page (/)**

- Brief project description
- CTA to login/register

### **8.2 Authentication Pages**

- Login form
- Register form

### **8.3 Dashboard**

- Monthly summary cards
- Income vs expense chart

### **8.4 Transactions Page**

- Transaction table
- Add / edit / delete transaction

### **8.5 Categories Page**

- List categories
- Add new category

---

## **9\. User Flow**

1. User opens landing page
2. User registers or logs in
3. User is redirected to dashboard
4. User creates categories
5. User adds transactions
6. Dashboard updates summary & chart automatically

---

## **10\. UI/UX Principles**

- Clean and minimal interface
- Mobile-responsive layout
- Clear call-to-action buttons
- No excessive animation
- Fast load time

---

## **11\. Project Structure (Recommended)**

/app  
 /(auth)  
 /login  
 /register  
 /dashboard  
 /transactions  
 /categories  
/lib  
 supabaseClient.ts  
/components  
 Navbar.tsx  
 SummaryCard.tsx  
 TransactionTable.tsx

---

## **12\. Non-Functional Requirements**

- Secure authentication
- Proper error handling
- Clean and readable code
- Consistent naming conventions

---

## **13\. Future Improvements (Not Implemented)**

- Budget planning feature
- Export transactions (CSV)
- Advanced analytics
- Dark mode

---

## **14\. Portfolio Value Statement**

This project demonstrates the ability to:

- Design a real-world use case
- Model relational data using PostgreSQL
- Implement authentication and protected routes
- Build a clean and usable dashboard
- Deliver a complete product from concept to deployment

---

## **15\. Deployment**

- Platform: Vercel
- Environment variables for Supabase
- Production-ready configuration

---

## **16\. Final Notes for AI Assistant**

When assisting with this project:

- Do NOT introduce unnecessary complexity
- Follow the defined scope strictly
- Prioritize clarity, simplicity, and correctness
- Treat this as a production-minded portfolio project

supabase

project name personal-finance
password iPxAYwudlFva0oAr

NEXT_PUBLIC_SUPABASE_URL=https://foopvxskfwntnlhshelr.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=sb_publishable_6pivRKowVmXpi9N0NzRT1A_RLY628vv

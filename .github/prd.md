---
applyTo: "**/*.{ts,tsx,js,jsx}"
---

# 1. Overview & Objective
This document outlines the requirements for a free, open-source personal finance web application.

The primary objective is to create a comprehensive, intuitive, and private tool that empowers users to take full control of their financial lives. It will provide a unified platform to track spending, manage budgets, save for goals, and understand one's complete financial picture without subscription fees or privacy compromises.

# 2. Target Audience
- Budget-Conscious Individuals: Users actively seeking to manage their money better and looking for powerful, free alternatives to paid apps like YNAB or Monarch Money.
- Students & Young Professionals: Individuals who are new to managing finances and need a simple yet comprehensive tool to build good financial habits.
- Privacy-Focused Users: People who are uncomfortable with proprietary finance apps that may analyze or sell user data.
- Open-Source Enthusiasts: Developers and tech-savvy users who prefer self-hostable, transparent, and community-driven software.

# 3. User Problem Statement
Managing personal finances is complex and often requires juggling multiple accounts, debts, and goals. Existing solutions are frequently expensive, too simplistic, or raise significant privacy concerns. Users lack a single, free, and trustworthy tool that provides a holistic view of their financial health—from daily transactions and budgets to long-term goals and investments.

# 4. Core Features & User Stories

## Epic 1: Accounts & Transactions

Provide a unified view of all financial accounts and the ability to track money movement.

- As a user, I want to add various types of accounts (checking, savings, credit card, in-hand cash, stocks, mutual funds), so that I can see my complete net worth in one place.
- As a user, I want to log income, expense, and transfer transactions, so that my account balances are always accurate.
- As a user, I want to assign a category, sub-category, payee, and notes to each transaction so that I can analyze my spending habits in detail.
- As a user, I want to view a filterable and searchable list of all transactions across all accounts.

## Epic 2: Budgeting

Enable users to control their spending and stay on track with their financial plans.

- As a user, I want to create monthly or weekly budgets for specific spending categories (e.g., "Groceries," "Transport"), so that I can set and enforce spending limits.
- As a user, I want to see a visual progress bar for each budget, so that I can quickly understand how much I have spent versus what is remaining.

## Epic 3: Savings Goals (Targets)

Help users save for specific life goals.

- As a user, I want to create savings targets with a name, target amount, and desired date (e.g., "Down Payment," "Vacation Fund"), so that I can motivate myself to save.
- As a user, I want to manually allocate funds from my accounts towards my savings targets, so that I can see my progress towards each goal.

## Epic 4: Payees & Debt Management

Track financial relationships and liabilities.

- As a user, I want to create and manage a list of payees (e.g., "Landlord," "Friend I lent money to"), so that I can consistently assign transactions.
- As a user, I want to track money I have lent to others, so that I know who owes me, how much, and when it has been repaid.
- As a user, I want to track money I owe to others, so that I have a clear view of my liabilities.

## Epic 5: Recurring Payments & Income

Automate the tracking of regular financial events.

- As a user, I want to set up recurring expenses (e.g., subscriptions, rent), so that they are automatically logged on schedule.
- As a user, I want to set up recurring income (e.g., salary), so that I can track how much has been paid to and how much is due. For example, if i recieve a monthly payment of $2000 as salary but only $1500 has been paid to me, I want to be able to track, visualize and analyze that information.

## Epic 6: Windfall & Bonus Allocation

Provide a structured way to manage unexpected income.

- As a user, I want to use a specific feature to manage bonuses or extra money, so that I can thoughtfully allocate it to my savings goals, budgets, or paying down debt.

# 5. Technical Stack & Design Principles

- Frontend: React web application, bootstrapped with Next.js 15.5, following all the best practices of React 19.
- Backend: Convex for the real-time database, serverless functions, and authentication.
- UI Library: shadcn/ui.
- Design Philosophy:
  - Minimal & Clean: Utilize the default shadcn/ui theme to create a modern, uncluttered interface.
  - Intuitive: The user flow should be logical and easy to navigate for non-technical users.
  - Powerful & Comprehensive: While the UI should be simple, the underlying features must be robust and cover all core aspects of personal finance management.
  - Responsive: The application must be fully functional and visually appealing on all screen sizes, from mobile phones to desktops.
  - Inspiration for design comes from powerful, fast and good to use web apps such as Linear, Cal.com, Opencut, etc.

# 6. Success Metrics

- User Adoption: Number of accounts, budgets, and goals created per active user.
- User Engagement: Daily Active Users (DAU) and the average number of transactions logged per week.
- Community Growth (Open-Source): GitHub stars, forks, and pull requests from community contributors.
- User Retention: Percentage of users who return to the app weekly/monthly after signing up.

# 7. Out of Scope (For Version 1.0)

To ensure a focused and timely initial release, the following features will not be included in the first version:

- Multi-currency support (we start with INR for now).
- Advanced investment portfolio analysis (e.g., performance charts, asset allocation).
- Shared budgets or accounts for multiple users (e.g., couples, families).
- Native mobile applications (focus will be on a high-quality Progressive Web App).
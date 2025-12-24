# Candidate Filtering & Ranking System

A Next.js-based system that filters and ranks candidates based on a job description and recruiter-defined criteria.

## 🚀 Features
- Hard filtering by experience, location, and salary
- Weighted skill-based scoring (required & preferred skills)
- Normalized candidate score (0–1)
- Ranked candidate list with explainable results
- Clean, modern UI built with Tailwind CSS
- Backend API using Next.js API routes

## 🛠 Tech Stack
- Next.js
- React
- TypeScript
- Tailwind CSS

## 📌 How It Works
1. Job description and recruiter filters are sent to the backend
2. Candidates failing hard filters are removed
3. Remaining candidates are scored and ranked
4. Results include matched/missing skills and experience fit

## ▶ Run Locally
```bash
npm install
npm run dev

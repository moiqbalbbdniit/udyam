# 🚀 Udyam Registration Form Clone – Internship Project  

[![Next.js](https://img.shields.io/badge/Next.js-13+-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel)](https://your-vercel-link.vercel.app)

---

## 📖 Project Overview  

This project is a **90%-accurate UI clone** of the official [Udyam Registration Portal](https://udyamregistration.gov.in/UdyamRegistration.aspx) for **MSME registration**, developed as part of my internship assignment.  
It replicates the form, styling, and UX of the original government site while integrating a **fully functional backend** for data submission and retrieval.  

---

## ✨ Features  

✅ **Realistic UI** – Matches the original Udyam portal design (90% accuracy)  
✅ **Dynamic Form Rendering** – Form fields generated from a **scraped schema JSON**  
✅ **MongoDB Integration** – Stores all submissions securely in the database  
✅ **Mongoose Models** – Schema-based validation on the backend  
✅ **API Endpoints** –  
   - `/api/submit` → Save form data  
   - `/api/submissions` → Fetch saved submissions  
✅ **Live Table View** – Displays saved submissions right below the form  
✅ **Responsive Design** – Works on mobile, tablet, and desktop  
✅ **Deployed on Vercel** – Ready for production  

---

## 🛠️ Tech Stack  

| Layer       | Technology |
|-------------|------------|
| **Frontend** | Next.js 13+, React, Tailwind CSS, ShadCN UI |
| **Backend** | Next.js API Routes, Mongoose |
| **Database** | MongoDB Atlas |
| **Deployment** | Vercel |

---

## 📂 Folder Structure  
app/
page.tsx # Main page rendering the form
components/
DynamicForm.tsx # Dynamic Udyam form component
data/
udyam_step1_step2_schema.json # Scraped form field schema
api/
submit/route.ts # API endpoint for saving data
submissions/route.ts # API endpoint for fetching data
lib/
mongodb.ts # MongoDB connection helper
models/
Submission.ts # Mongoose model


---

## 🔍 How It Works  

### **Step 1 – Scraping the Schema**
- Used **Puppeteer** to scrape the Udyam registration site form fields  
- Saved as `udyam_step1_step2_schema.json`

### **Step 2 – Dynamic Form Rendering**
- `DynamicForm.tsx` reads schema and generates UI fields dynamically  
- Added Tailwind + ShadCN UI components for clean look

### **Step 3 – Backend Integration**
- Created `/api/submit` endpoint to store submissions in MongoDB  
- Created `/api/submissions` endpoint to retrieve stored data

### **Step 4 – Table Display**
- Submissions are shown in a responsive table below the form  
- Displays **step**, **submitted data**, and **submission date**

---

## 📸 Screenshots  

### **Form UI**
![Form Screenshot](./screenshots/form.png)

### **Saved Data Table**
![Table Screenshot](./screenshots/table.png)

---

## 🚀 Getting Started  

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/moiqbalbbdniit/UdyamRegistration.git
cd UdyamRegistration


🔗 Click here to view on Vercel
https://udyam-registration-rust.vercel.app/

👨‍💻 Author
Mohammad Iqbal
ki925053@gmail.com

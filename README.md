# Airhop

Welcome to **Airhop**!  
Airhop is an application designed to enhance your user experience with seamless navigation, beautiful layouts, and a user-friendly interface.

---

## 📸 Screenshots & Logo

### Logo
![Airhop Logo](https://github.com/abhijyot04/Airhop/blob/main/public/placeholder-logo.png)
<br>
[SVG Version](https://github.com/abhijyot04/Airhop/blob/main/public/placeholder-logo.svg)

### User Profile & Placeholders
![Profile Placeholder](https://github.com/abhijyot04/Airhop/blob/main/public/placeholder-user.jpg)
![General Placeholder](https://github.com/abhijyot04/Airhop/blob/main/public/placeholder.jpg)
[SVG Placeholder](https://github.com/abhijyot04/Airhop/blob/main/public/placeholder.svg)

---

## 🚀 Features

- User signup, login, and profile management
- Dashboard for easy navigation
- Favorites and search history
- Information and contact pages

---

## 🛠️ Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (Latest LTS recommended)
- [pnpm](https://pnpm.io/) or [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (for backend)

### Clone the repository

```bash
git clone https://github.com/abhijyot04/Airhop.git
cd Airhop
```

### Install dependencies

Using **pnpm**:

```bash
pnpm install
```

Or using **npm**:

```bash
npm install
```

### Set up MongoDB

- If you are running MongoDB locally, ensure it's started.
- Use the included scripts to set up a local instance:

  - For Windows (Batch):
    ```bash
    ./setup-mongodb.bat
    ```
  - For Windows (Powershell):
    ```powershell
    ./setup-mongodb.ps1
    ```

### Configure Environment

- Create a `.env` file at the root (if required) based on your environment.

### Running the Application

```bash
pnpm dev
# or
npm run dev
```

App will usually run at `http://localhost:3000/`

---

## 📂 Project Structure

- `app/` - Main application, including pages like About, Contact, Dashboard, Login, Profile, Search, Signup, and more.
- `backend/` - Backend services and APIs.
- `public/` - Static files, logos, and images.
- `components/` - React or UI components.
- `styles/` - Global styling.

---

## 🤝 Contributing

Feel free to fork this project, make changes, and submit pull requests!

---

## 📝 License

Distributed under the MIT License.

---

## ℹ️ More

Questions? Reach out via [Issues](https://github.com/abhijyot04/Airhop/issues) or check out the respective `about` and `contact` pages in the app.

Enjoy using **Airhop**! 🚀
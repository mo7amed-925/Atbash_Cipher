# 🔐 Atbash Cipher Application

A modern desktop application built with **Java + JavaFX** that allows users to encrypt and decrypt text using the **Atbash Cipher**.

---

## ✨ Features

* 🔄 Encrypt & Decrypt text using Atbash Cipher
* 🎨 Modern UI with smooth animations
* 🌙 Glass-style design with background theme
* 📖 Built-in Help section explaining the cipher
* 👥 Credentials section with external links (LinkedIn / GitHub)

---

## 🧠 What is Atbash Cipher?

Atbash is a classical substitution cipher where each letter is replaced by its opposite in the alphabet:

```
A ↔ Z
B ↔ Y
C ↔ X
...
```

### Example:

```
HELLO → SVOOL
```

👉 The same process is used for both encryption and decryption.

---

## 🛠️ Technologies Used

* Java
* JavaFX (WebView)
* HTML / CSS / JavaScript

---

## 🚀 How to Run

### 1. Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
```

---

### 2. Open in IntelliJ IDEA

* Open the project folder
* Make sure Java JDK is installed

---

### 3. Add JavaFX

Download JavaFX SDK and add it:

```
File → Project Structure → Libraries → Add → javafx/lib
```

---

### 4. VM Options

Add this in Run Configuration:

```
--module-path "path_to_javafx/lib" --add-modules javafx.controls,javafx.web
```

---

### 5. Run the project

Click ▶️ Run

---

## 📁 Project Structure

```
src/
 ├── Main.java
 ├── AtbashCipher.java
resources/
 ├── index.html
 ├── style.css
 ├── bridge.js
 ├── background.jpg
```

---

## 👨‍💻 Developers

* Mohamed Ali
* Youssef Tarek

---

## 📌 Notes

* JavaFX is required to run the application
* Works as a desktop app using WebView

---

## ⭐ Support

If you like this project, consider giving it a ⭐ on GitHub!

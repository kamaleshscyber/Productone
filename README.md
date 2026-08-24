ProductOne — Computer & Laptop Store

A modern computer and laptop store web application built with HTML, CSS, and Vanilla JavaScript, featuring product browsing, detailed specifications, search, shopping cart functionality, and a basic client-side firewall simulation.

🚀 Features
🛒 Product browsing and categories
💻 Laptops, desktops, components and accessories
🔍 Product search and filtering
📋 Detailed product specifications
🛍️ Shopping cart with persistent storage
🌐 External store search
🛡️ Basic firewall simulation
🚦 IP blocklist management
📊 Live simulated traffic statistics
💾 Firewall settings stored using localStorage
📱 Responsive web interface

The firewall is intentionally a simulation. It generates fake inbound requests and applies client-side filtering rules; it does not inspect real network traffic.

🛠️ Technologies
HTML5
CSS3
JavaScript
LocalStorage
SVG
Git & GitHub
📁 Project Structure
ProductOne/
├── index.html
├── style.css
├── app.js
├── products.js
├── README.md
├── .gitignore
└── assets/
    └── img/

This matches the structure documented in your existing README.

▶️ Run Locally

Open the project in VS Code and use Live Server:

Right Click index.html
→ Open with Live Server

The project can also be opened directly in a browser because it is entirely client-side.

🛡️ Firewall Simulation

The firewall demo includes:

Enable/disable firewall
IPv4 blocklist
Add/remove IP rules
Simulated inbound requests
Allow/Block decisions
Traffic statistics
Live traffic log

The simulator generates a request approximately every 1.5 seconds while the firewall page is active.

⚠️ Disclaimer

This project is a demo storefront and firewall simulation.

It does not process real payments or inspect real network traffic. For production use, the firewall rule engine would need to be connected to a backend or edge firewall API.

🔮 Future Improvements
Real backend API
Real authentication
Database integration
Real payment gateway
Server-side firewall
Real-time network monitoring
Admin dashboard
Product management system
👨‍💻 Project

ProductOne — Computer & Laptop Store

Built as a web application project combining e-commerce functionality with cybersecurity concepts.

# Invoice POS System

## Features (based on the requirement)
- View created invoice list with pagination
- Add invoice with validation
- Search for product and infinite scroll inside invoice form
- View revenue timeline that updates using websocket everytime the invoice is added

## Tech Stack

| Layer      | Technology                |
|-----------|----------------------------|
| Frontend  | React TypeScript           |
| Backend   | Node.js + Express.js       |
| Database  | PostgreSQL                 |
| Package Manager | npm / yarn           |

# Result
## Invoice List
<img width="1470" height="745" alt="image" src="https://github.com/user-attachments/assets/cc9d1407-a718-4b27-b560-95519485a687" />

## Create Invoice
<img width="1470" height="830" alt="image" src="https://github.com/user-attachments/assets/9d4083f1-fb38-40a2-92c3-1caeb65d5974" />
<img width="1470" height="830" alt="image" src="https://github.com/user-attachments/assets/f9bc3cd0-caa7-4d65-995e-7cc2dbd4059b" />
<img width="1470" height="830" alt="image" src="https://github.com/user-attachments/assets/d03964ea-c918-46d5-b4b0-54831358bed5" />


## Timeline Revenue
<img width="1470" height="396" alt="image" src="https://github.com/user-attachments/assets/5c26018f-b0df-42a6-847c-079f0e55b7fe" />
<img width="1470" height="923" alt="image" src="https://github.com/user-attachments/assets/d07a117e-4ef8-4b4e-92dc-d05052ea2b8f" />

## Installation and Setup

### 1. Clone the Repository
```
git clone https://github.com/JoannneLeee/invoice-pos.git
cd invoice-pos
```

### 2. Setup Backend (Server)
```
cd BE/src
npm install
node main.js
```
The Backend will run on
```
http://localhost:3000
```
### 3. Setup Frontend (Client)
```
cd ../frontend
npm install
npm start
```
The Frontend will run on
```
http://localhost:5173
```











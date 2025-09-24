
import { Customer, Order, User, UserRole } from './src/models';

// Mock data for demonstration
const mockUsers: User[] = [
    { id: 'admin', email: 'admin@example.com', role: 'admin', displayName: 'Admin User' },
    { id: 'courier1', email: 'courier1@example.com', role: 'courier', displayName: 'Courier One' },
    { id: 'warehouse', email: 'warehouse@example.com', role: 'warehouse', displayName: 'Warehouse User' },
];

const mockCustomers: Customer[] = [
    {
        id: 'cust1',
        name: 'John Doe',
        phoneNumber: '123456789',
        address: '123 Main St',
        district: 'Central',
        city: 'Metropolis',
        location: { latitude: 0, longitude: 0 },
        totalLiters: 100,
        downlineCount: 2,
    }
];

const mockOrders: Order[] = [
    {
        id: 'order1',
        customer: {
            name: 'Jane Smith',
            phoneNumber: '987654321',
            district: 'Downtown',
            city: 'Metropolis',
        },
        liters: 50,
        status: 'ready',
        createdAt: new Date(),
        updatedAt: new Date(),
    }
];

// --- UI Components (placeholders) ---

function AdminDashboard() {
    console.log("--- Admin Dashboard ---");
    console.log("Quick Pick Up, Order List, Customer Management, Billing, Settings, User Management");
}

function CustomerDashboard() {
    console.log("--- Customer Dashboard ---");
    console.log("Request Pickup, Track Order, Transaction History, Referral System, Chat with Courier, Track Courier");
}

function CourierDashboard() {
    console.log("--- Courier Dashboard ---");
    console.log("Claim Order, Update Status, Input Liters, Upload Proof, Cancel Pickup, Pickup History, GPS Tracking, Chat Customer");
}

function WarehouseDashboard() {
    console.log("--- Warehouse Dashboard ---");
    console.log("Verify Pickup, Revise Data");
}


// --- Main Application Logic ---

function main(currentUser: User) {
    console.log(`Welcome, ${currentUser.displayName || currentUser.email}!`);

    switch (currentUser.role) {
        case 'admin':
            AdminDashboard();
            break;
        // Customer is not a user role, but a separate entity
        // case 'customer':
        //     CustomerDashboard();
        //     break;
        case 'courier':
            CourierDashboard();
            break;
        case 'warehouse':
            WarehouseDashboard();
            break;
        default:
            console.log("Invalid user role");
    }
}

// Simulate running the app for different users

console.log("--- Running app for Admin ---");
main(mockUsers[0]);

console.log("\n--- Running app for Courier ---");
main(mockUsers[1]);

console.log("\n--- Running app for Warehouse ---");
main(mockUsers[2]);

// We can also show the customer view
console.log("\n--- Customer View ---");
CustomerDashboard();

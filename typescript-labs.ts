export {};

// All seven TypeScript lab solutions.
// Compile: tsc --noEmit --strict --target es2022 typescript-labs.ts
// Run: npx tsx typescript-labs.ts


// ============================================================
// Lab 1: Tuple – Student Information
// ============================================================
// Declare a tuple: [Student ID, Student Name, Marks]
let student: [number, string, number] = [101, "Amit", 85];

// Display student details
console.log(`Student ID: ${student[0]}`);
console.log(`Student Name: ${student[1]}`);
console.log(`Marks: ${student[2]}`);

// Use destructuring
const [id, name, marks] = student;

// Display name in uppercase
console.log(`Student Name in Uppercase: ${name.toUpperCase()}`);


// ============================================================
// Lab 2: keyof – Product Property Access
// ============================================================
interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

// Create ProductKeys using keyof
type ProductKeys = keyof Product; // "id" | "name" | "price" | "category"

// Create product object
const laptop: Product = {
    id: 1,
    name: "Laptop",
    price: 55000,
    category: "Electronics",
};

// Create displayProductProperty() function
function displayProductProperty<K extends ProductKeys>(product: Product, key: K): Product[K] {
    console.log(`Product Property: ${key}`);
    console.log(`Value: ${product[key]}`);
    return product[key];
}

// Call the function
displayProductProperty(laptop, "name");
console.log();
displayProductProperty(laptop, "price");

// displayProductProperty(laptop, "brand");
// Error: Argument of type '"brand"' is not assignable to parameter of type 'keyof Product'.


// ============================================================
// Lab 3: Partial – Update Book Details
// ============================================================
interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
}

// Create Partial utility type
type UpdateBook = Partial<Book>;

// Create original book object
const book: Book = {
    id: 1,
    title: "Clean Code",
    author: "Robert C. Martin",
    price: 500,
};

// Create update object
const priceUpdate: UpdateBook = { price: 600 };

// Display updated details
const updatedBook: Book = { ...book, ...priceUpdate };

console.log(`Original Book Price: ${book.price}`);
console.log(`Updated Book Price: ${updatedBook.price}`);


// ============================================================
// Lab 4: Pick and Omit – Customer Information
// ============================================================
interface Customer {
    id: number;
    name: string;
    email: string;
    password: string;
}

// Use Pick
type CustomerContact = Pick<Customer, "name" | "email">;

// Use Omit
type PublicCustomer = Omit<Customer, "password">;

// Create objects
const contact: CustomerContact = {
    name: "Priya",
    email: "priya@gmail.com",
};

const publicInfo: PublicCustomer = {
    id: 101,
    name: "Priya",
    email: "priya@gmail.com",
};

// Display details
console.log("Customer Contact Information:");
console.log(`Name: ${contact.name}`);
console.log(`Email: ${contact.email}`);
console.log();
console.log("Customer Public Information:");
console.log(`ID: ${publicInfo.id}`);
console.log(`Name: ${publicInfo.name}`);
console.log(`Email: ${publicInfo.email}`);


// ============================================================
// Lab 5: Required and Readonly – Vehicle Registration
// ============================================================
interface Vehicle {
    id?: number;
    brand?: string;
    model?: string;
}

// Use Required
type RegisteredVehicle = Required<Vehicle>;

// Use Readonly
type LockedVehicle = Readonly<RegisteredVehicle>;

// Create vehicle object
const vehicle: LockedVehicle = {
    id: 101,
    brand: "Toyota",
    model: "Innova",
};

// Display vehicle details
console.log(`Vehicle ID: ${vehicle.id}`);
console.log(`Vehicle Brand: ${vehicle.brand}`);
console.log(`Vehicle Model: ${vehicle.model}`);

// Try modifying vehicle brand
// vehicle.brand = "Honda";
// Error: Cannot assign to 'brand' because it is a read-only property.


// ============================================================
// Lab 6: Decorator – Method Call Logger
// ============================================================
// Create the log decorator
function log(originalMethod: any, context: ClassMethodDecoratorContext) {
    const methodName = String(context.name);

    return function (this: any, ...args: any[]) {
        console.log(`Calling ${methodName} with arguments: ${args.join(", ")}`);
        const result = originalMethod.call(this, ...args);
        console.log(`Result: ${result}`);
        return result;
    };
}

// Create the Calculator class
class Calculator {
    @log
    add(a: number, b: number): number {
        return a + b;
    }

    @log
    multiply(a: number, b: number): number {
        return a * b;
    }
}

// Call the methods
const calc = new Calculator();
calc.add(10, 20);
console.log();
calc.multiply(4, 5);


// ============================================================
// Lab 7: Library Inventory – Challenge
// ============================================================
interface LibraryItem {
    id: number;
    title: string;
    author: string;
    copies: number;
    isbn?: string;
}

// Derived types
type NewItem = Omit<LibraryItem, "id">;
type ItemUpdate = Partial<NewItem>;
type ItemSummary = Pick<LibraryItem, "title" | "author">;
type CatalogRecord = Readonly<Required<LibraryItem>>;
type Loan = [itemId: number, borrower: string, days: number];

const inventory: LibraryItem[] = [];
let nextId = 1;

function addItem(item: NewItem): LibraryItem {
    const created: LibraryItem = { id: nextId++, ...item };
    inventory.push(created);
    return created;
}

function updateItem(id: number, changes: ItemUpdate): LibraryItem | undefined {
    const index = inventory.findIndex((i) => i.id === id);
    if (index === -1) return undefined;
    inventory[index] = { ...inventory[index], ...changes };
    return inventory[index];
}

function getField<K extends keyof LibraryItem>(item: LibraryItem, key: K): LibraryItem[K] {
    return item[key];
}

function toSummary(item: LibraryItem): ItemSummary {
    return { title: item.title, author: item.author };
}

function toCatalogRecord(item: LibraryItem): CatalogRecord {
    return { ...item, isbn: item.isbn ?? "N/A" };
}

// 1. Add items
addItem({ title: "Clean Code", author: "Robert C. Martin", copies: 3, isbn: "9780132350884" });
addItem({ title: "Refactoring", author: "Martin Fowler", copies: 2 });

console.log("Inventory:");
for (const item of inventory) {
    const s = toSummary(item);
    console.log(`${item.id}. ${s.title} by ${s.author} (${getField(item, "copies")} copies)`);
}

// 2. Update copies with Partial
const updated = updateItem(2, { copies: 5 });
console.log();
console.log(`Updated copies of "${updated?.title}": ${updated?.copies}`);

// 3. Loans as tuples
const loans: Loan[] = [
    [1, "Amit", 14],
    [2, "Priya", 7],
];
console.log();
console.log("Loans:");
for (const [itemId, borrower, days] of loans) {
    const title = inventory.find((i) => i.id === itemId)?.title;
    console.log(`${borrower} borrowed "${title}" for ${days} days`);
}

// 4. Read-only catalog record
const record = toCatalogRecord(inventory[1]);
console.log();
console.log(`Catalog Record: ${record.id} | ${record.title} | ISBN: ${record.isbn}`);
// record.copies = 10;
// Error: Cannot assign to 'copies' because it is a read-only property.

class User{
    constructor(name, email, password, phone){
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
    }
}

class Product{
    constructor(name, quantity, price){
        this.name = name;
        this.quantity = quantity;
        this.price = price;
    }
}

User("Fikayo", "test@gmail.com", "password123", "08012345678")
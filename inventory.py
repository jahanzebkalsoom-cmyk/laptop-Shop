"""Simple inventory management CLI for a laptop shop."""

inventory = []
next_id = 1


def add_laptop():
    global next_id
    brand = input("Enter laptop brand: ").strip()
    model = input("Enter laptop model: ").strip()
    if not brand or not model:
        print("Brand and model cannot be empty.")
        return

    try:
        price = float(input("Enter laptop price: ").strip())
        quantity = int(input("Enter laptop quantity: ").strip())
    except ValueError:
        print("Price must be a number and quantity must be an integer.")
        return

    laptop = {
        "id": next_id,
        "brand": brand,
        "model": model,
        "price": price,
        "quantity": quantity,
    }
    inventory.append(laptop)
    next_id += 1
    print(f"Laptop added with ID {laptop['id']}.")


def delete_laptop():
    if not inventory:
        print("No laptops in inventory.")
        return

    try:
        laptop_id = int(input("Enter the laptop ID to delete: ").strip())
    except ValueError:
        print("Please enter a valid integer ID.")
        return

    for laptop in inventory:
        if laptop["id"] == laptop_id:
            inventory.remove(laptop)
            print(f"Deleted laptop ID {laptop_id}.")
            return

    print(f"No laptop found with ID {laptop_id}.")


def search_by_brand():
    brand = input("Enter brand to search: ").strip().lower()
    if not brand:
        print("Brand cannot be empty.")
        return

    results = [l for l in inventory if l["brand"].lower() == brand]
    if not results:
        print(f"No laptops found for brand '{brand}'.")
        return

    print(f"Found {len(results)} laptop(s) for brand '{brand}':")
    for laptop in results:
        print(
            f"ID: {laptop['id']} | Brand: {laptop['brand']} | Model: {laptop['model']} | "
            f"Price: ${laptop['price']:.2f} | Quantity: {laptop['quantity']}"
        )


def show_inventory():
    if not inventory:
        print("Inventory is empty.")
        return

    print("Current inventory:")
    for laptop in inventory:
        print(
            f"ID: {laptop['id']} | Brand: {laptop['brand']} | Model: {laptop['model']} | "
            f"Price: ${laptop['price']:.2f} | Quantity: {laptop['quantity']}"
        )


def show_menu():
    print("\nLaptop Shop Inventory")
    print("1. Add laptop")
    print("2. Delete laptop")
    print("3. Search by brand")
    print("4. Show inventory")
    print("5. Exit")


def main():
    while True:
        show_menu()
        choice = input("Select an option (1-5): ").strip()

        if choice == "1":
            add_laptop()
        elif choice == "2":
            delete_laptop()
        elif choice == "3":
            search_by_brand()
        elif choice == "4":
            show_inventory()
        elif choice == "5":
            print("Goodbye!")
            break
        else:
            print("Invalid option. Please choose a number from 1 to 5.")


if __name__ == "__main__":
    main()

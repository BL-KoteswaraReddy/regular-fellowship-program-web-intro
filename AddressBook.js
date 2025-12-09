//UC 1
class AddressBook
{
     firstName;
     lastName;
     address;
     city;
     state;
     zip;
     phone;
     email;

//UC 2 Ability to ensure Valid
// Contacts are added... - First Name and Last Name should start with
// Capital and Minimum 3 Characters
// - Address, City and State should also have
// minimum 4 characters
// - Zip, Phone and Email should be valid as done in
// the Pattern Exercise
// - Throw Error if the RegEx test fails
// Validation patterns

        constructor(firstName,lastName,address,city,state,zip,phone,email)
        {
        const namePattern = /^[A-Z][a-zA-Z]{2,}$/;            // Capital + min 3 chars
        const addressPattern = /^[A-Za-z0-9\s]{4,}$/;         // Min 4 chars
        const zipPattern = /^[1-9][0-9]{5}$/;                 // 6-digit PIN code
        const phonePattern = /^[6-9]\d{9}$/;                  // 10-digit phone (Indian format)
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;

        // Validations with error handling
        if (!namePattern.test(firstName)) {
            throw new Error("Invalid First Name: Must start with capital and be minimum 3 characters.");
        }
        if (!namePattern.test(lastName)) {
            throw new Error("Invalid Last Name: Must start with capital and be minimum 3 characters.");
        }
        if (!addressPattern.test(address)) {
            throw new Error("Invalid Address: Minimum 4 characters required.");
        }
        if (!addressPattern.test(city)) {
            throw new Error("Invalid City: Minimum 4 characters required.");
        }
        if (!addressPattern.test(state)) {
            throw new Error("Invalid State: Minimum 4 characters required.");
        }
        if (!zipPattern.test(zip)) {
            throw new Error("Invalid ZIP: Must be a 6-digit valid Indian PIN code.");
        }
        if (!phonePattern.test(phone)) {
            throw new Error("Invalid Phone Number: Must be 10 digits starting with 6-9.");
        }
        if (!emailPattern.test(email)) {
            throw new Error("Invalid Email Address.");
        }

        // Assign values after validation succeeds
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
        this.city = city;
        this.state = state;
        this.zip = zip;
        this.phone = phone;
        this.email = email;
       }
}
let contactOne = new AddressBook("kotireddy","malle","Mantralayam","kurnool","Andhra pradesh","361001","9581812121","koti@gmail.com");
console.log(contactOne);
console.log("UC 1 Contact created successfully");
try {
    let contactOne = new AddressBook(
        "i",
        "Reddy",
        "Mantralayam",
        "Kurnool",
        "AndhraPradesh",
        "400088",
        "9581812121",
        "koti@gmail.com"
    );

    console.log(contactOne);
    console.log("Contact created successfully!");

} 
catch (error) 
{
    console.error("Error:", error.message);
}
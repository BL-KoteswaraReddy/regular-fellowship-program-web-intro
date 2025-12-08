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
    constructor(firstName,lastName,address,city,state,zip,phone,email)
    {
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
console.log("Contact created successfully");

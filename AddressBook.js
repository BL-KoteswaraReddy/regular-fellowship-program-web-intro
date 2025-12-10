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
//UC 3 Ability to create a New Address Book array and add new Contacts to it
   let addressBookArray = new Array();
try 
{
    let contactOne = new AddressBook(
        "Koteswara",
        "Reddy",
        "Mantralayam",
        "Kurnool",
        "AndhraPradesh",
        "400088",
        "9581812121",
        "koti@gmail.com"
    );
       addressBookArray.push(contactOne);
    let contactTwo = new AddressBook(
        "Harinath",
        "Reddy",
        "Mantralayam",
        "Tirupati",
        "Rayalaseema",
        "400088",
        "9581812121",
        "koti@gmail.com"
    );
         addContact(addressBookArray, contactTwo);
    let contactThree = new AddressBook(
        "Babu",
        "Mallela",
        "Mantralayam",
        "kadapa",
        "Rayalaseema",
        "400088",
        "9581812121",
        "koti@gmail.com"
    );
         addContact(addressBookArray, contactThree);
    let contactFour = new AddressBook(
        "Ramarao",
        "Nandamuri",
        "Mantralayam",
        "Anantapur",
        "Rayalaseema",
        "400088",
        "9581809809",
        "koti@gmail.com"
    );
    addContact(addressBookArray, contactFour);
    let contactFive = new AddressBook(
        "Ramarao",
        "Nandamuri",
        "Yemmiganur",
        "Kurnool",
        "AndhraPradesh",
        "400088",
        "9581809809",
        "koti@gmail.com"
    );
    addContact(addressBookArray, contactFive);
   //console.log("UC 3 creating new Address Book array and adding new contacts ", addressBookArray);
} 
catch (error) 
{
    console.error("Error:", error.message);
}

//UC 4 Editing contact details
function editDetails(addressBookArray,nameToSearch,updateDetails)
{
    let index = addressBookArray.findIndex(contact =>
    contact.firstName.toLowerCase()===nameToSearch.toLowerCase()||
    contact.lastName.toLowerCase()===nameToSearch.toLowerCase());
    
    if(index===-1)
    {
        console.log("Contact name not found with name ", nameToSearch);
        return;
    }
    try
    {
        let oldContact = addressBookArray[index];
        let newContact = new AddressBook
        (updateDetails.firstName || oldContact.firstName,
            updateDetails.lastName || oldContact.lastName,
            updateDetails.address||oldContact.address,
            updateDetails.city || oldContact.city,
            updateDetails.state || oldContact.state,
            updateDetails.zip || oldContact.zip,
            updateDetails.phone||oldContact.phone,
            updateDetails.email || oldContact.email
        )
        addressBookArray[index] = newContact;
    }
    catch(error)
    {
        console.log("Update failed:",error.message);
    }
}
//editDetails(addressBookArray,"Ramarao",
  //  {phone:"7783787878",
    //city:"Gadwal",
    //state:"Telangana"
//});
//console.log("UC 4 creating new Address Book array and adding new contacts ", addressBookArray);

//UC 5 Ability to find a person with name delete it from the array
function deleteContact(addressBookArray,searchName)
{
    let index = addressBookArray.findIndex(contact=>contact.firstName.toLowerCase()==searchName.toLowerCase());
    if(index === -1)
    {
        console.log("No contact is found with this name ",searchName);
    }
    let deleteContact = addressBookArray.splice(index,1)[0];
    console.log("Successfully 1 contact in AddressBook deleted"+(JSON.stringify(deleteContact, null, 2)));
    console.log("Total contacts "+JSON.stringify(addressBookArray, null, 2));
}
//deleteContact(addressBookArray,"Ramarao");


// UC 6 Ability to find number of contacts in the address book
let total = 0;
function findCounts(total,contact)
{
    return total+1;
}
function countingContacts(addressBookArray)
{
    return addressBookArray.reduce(findCounts,0);
}
// let countAccounts = countingContacts(addressBookArray);
// console.log("Counting accounts "+countAccounts);


//UC 7 Ability to ensure there is no Duplicate Entry of the same Person in the Address Book - Duplicate Check is done on Person Name
//before adding person to Address Book. - Use Array Functions of filter, map, reduce,
function isDuplicate(addressBookArray, firstName, lastName)
{
  return addressBookArray.filter(contact=>
    contact.firstName.toLowerCase()===firstName.toLowerCase()).length>0;
}
function addContact(addressBookArray, contact)
{
    if(isDuplicate(addressBookArray,contact.firstName, contact.lastName))
    {
       console.log("duplicate found "+contact.firstName);
       return;
    }
    else
    {
     addressBookArray.push(contact);
    }
}
//console.log("Total contact details are "+JSON.stringify(addressBookArray, null, 2));


//UC 8 Ability to search Person in a particular City or State - Use Array Functions of filter, map
function searchByState(addressBookArray,city)
{
   return addressBookArray.filter(cityName=>cityName.city.toLowerCase()===city.toLowerCase());
}
//let personSearchByState = searchByState(addressBookArray,"Kurnool");
//console.log("contact found based on city ", personSearchByState);


//UC 9 Ability to view Persons by City or State - Use Array Functions of filter, map, reduce..
function viewPersonByState(state)
{
  return addressBookArray.filter(person => person.state.toLowerCase()===state.toLowerCase());
}
// let viewPerson = viewPersonByState("AndhraPradesh");
// console.log("view persion based on state name ", JSON.stringify(viewPerson,null,2));


//UC 10 Ability to get number
// of contact persons i.e.
// count by City or State - Search Result will show count by city and by
// state
// - Use Array Functions of filter, map, reduce,
// etc to do the check


function countContactsBasedOnState(city)
{
 return addressBookArray.filter(person=>person.city.toLowerCase()===city.toLowerCase()).length;
}
// let countContact = countContactsBasedOnState("Kurnool");
// console.log("count of persons in given is city ", countContact);


// UC 11 Ability to sort the entries in the
// address book alphabetically by
// Person’s name
// - Use Console to sort person details by name
// - Use Collection Library for Sorting
// - Override toString method to finally Print Person Entry in
// Concole
// - Use Java Streams

function sortNameByAlphabatically()
{
    return addressBookArray.sort((p1,p2)=>p1.firstName.localeCompare(p2.firstName));
}
// let sortedList = sortNameByAlphabatically();
// console.log("sorted alphabatically ",sortedList);


//UC 12 Ability to sort the entries
// in the address book by
// City, State, or Zip - Write functions to sort person by City, State or
// Zip
// - Use Array Functions of filter, map, reduce, etc to.

function sortByState()
{
    return addressBookArray.sort((s1,s2)=>s1.state.localeCompare(s2.state));
}
//let sortedStates = sortByState();
//console.log("sorted based on state ", sortedStates);

function sortByCity()
{
    return addressBookArray.sort((c1,c2)=>c1.city.localeCompare(c2.city));
}
let sortedCities = sortByCity();
console.log("sorted cities based on alphabates", sortedCities);

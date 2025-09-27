class Vehicle{
    constructor(brand,details){
        this.brand = brand ;
        if (typeof details !== "object" || details === null) {
            throw new Error("Details must be an object and also not null.")
        }
        this.details = { ...details };
    }
    // read all details
    readDetails(){
        console.log(this.brand);
        console.log(Object.fromEntries(Object.entries(this.details)));
    }
    //update and add details
    addDetails(key,value){
     this.details[key] = value ;
     console.log(`add and update ${key} to ${value} `) ;
    }

    //remove details
    removeDetails(key){
        delete this.details[key];
        console.log(`key ${key} removed.`)
    }
     //this is making polymorphism testing
    showInfo(){
    console.log("This showInfo() from parent class.");
    }

}
const v1  = new Vehicle("Toyota",{price:200000,color:"red",speed:240});
const v2  = new Vehicle("BMW",{price:300000,color:"black",speed:200});
v1.readDetails();
v1.addDetails("price",10000000);
console.log(v1.details);

v1.removeDetails("color");
console.log(v1.details);

v1.addDetails("color","black");
console.log(v1.details);

console.log("\n");

v2.readDetails();

v2.addDetails("status","new");
console.log(v2.details);

v2.removeDetails("status");
v2.readDetails();

class Car extends Vehicle{
    constructor(brand,details,rating){
        super(brand,details);
        this.rating = rating ;
    }
    getInfo(){
        super.readDetails();
        console.log("Brand :",this.brand , "\nDetails :" ,this.details ," and Rating : ",this.rating);
    }
    showInfo(){
      console.log("This showInfo() from child class.");  
    }
}

const car1 = new Car("Merceedes",{color:"black",price:50000000},4.5);
car1.getInfo();
car1.addDetails("status","new");
car1.getInfo();

car1.showInfo();

const car2 = new Vehicle("Saab",{color:"red",price:6000000});
car2.showInfo();

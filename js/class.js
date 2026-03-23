// class

// class Human { 
//     constructor(name, age, city, country){
//         this.name = name
//         this.age = age
//         this.city = city
//         this.country = country
//     }

//     get fullAddress() {
//         return `${this.country} - ${this.city}`
//     }

//     set fullAddress({ country, city}) {
//         this.country = country
//         this.city = city
//     }
// } 

// const  human1 = new Human('HumanName', 19, 'Kentau', 'Kz')
// console.log(human1.fullAddress);
// human1.fullAddress = { country:'Kza', city: 'Kentau'}
// console.log(human1.fullAddress);


// human1


// class Human { 
//     constructor(name, age,){
//         this.name = name
//         this.age = age
//     }

//     sayName() {
//         console.log('My name is ', this.name)
//     }
// }

// class Worker extends Human {
//     constructor(name, age, job, salary) {
//         super(name, age)
//         this.job = job
//         this.salary = salary
//     }

//     sayName() {
//         super.sayName()
//         console.log('I am a worker and my name is: ', this.name)
        
//     }
// }

// const worker = new Worker('HumanName', 20,'Programmer', 100000)
// console.log(worker)
// worker.sayName()

class Human { 
    constructor(name, secondName, age, gender){
        this.name = name
        this.secondName = secondName
        this.age = age
        this.gender = gender
    }
     get fullName() {
    return `${this.name} ${this.secondName}`
    }

    set fullName({ name, secondName}) {
      this.name = name
      this.secondName = secondName
    }

}

class User extends Human {
 constructor(name, secondName, age, gender, role, email, login, password ) {
    super(name, secondName, age, gender)
    this.role = role
    this.email = email
    this.login = login
    this.password = password
 } 
} 

class ShowUserInfo {
    constructor(user) {
        this.user = user
    }

    addToHtml(selectorParrent, childEl) {
        const parrentEl = document.querySelector(selectorParrent)
        console.log(parrentEl, childEl)
        parrentEl.appendChild(childEl)

    }

    createHtmlStructure() {
        const div = document.createElement('div')
        div.classList.add('user-card')
        div.innerHtml = `
        <h1 class="user-fullName">${this.user.fullname}</h1>
        <h2 class="user-age">${this.user.age}</h2>
        <h2 class="user-gender">${this.user.gender}</h2>
        <h2 class="user-role">${this.user.role}</h2>
        <h3 class="user-email">${this.user.email}</h3>
        <h3 class="user-login">${this.user.login}</h3>
        `
     return div
  
        
 }
}

const users = []
users.push(new User(
    'User1', 'User1vich', 20, 'male', 'user', 'user1@gmail.com', 'user1%%', '12345'
))
users.push(new User(
    'User2', 'User1vich', 25, 'female', 'user', 'user2@gmail.com', 'user2%%', '12345'
))
users.push(new User(
    'User3', 'User1vich', 30, 'male', 'user', 'user3@gmail.com', 'user3%%', '12345'
))
users.push(new User(
    'User4', 'User1vich', 35, 'female', 'user', 'user4@gmail.com', 'user4%%', '12345'
))
users.push(new User(
    'User5', 'User1vich', 40, 'male', 'user', 'user5@gmail.com', 'user5%%', '12345'
))
users.push(new User(
    'User6', 'User1vich', 45, 'female', 'user', 'user6@gmail.com', 'user6%%', '12345'
))
users.push(new User(
    'User7', 'User1vich', 50, 'male', 'user', 'user7@gmail.com', 'user7%%', '12345'
))

users.forEach(user => {
    const showUserInfo = new ShowUserInfo(user)

    const userHtmlStructure = showUserInfo.createHtmlStructure()
    showUserInfo.addToHtml('.user-wrapper', userHtmlStructure)
})

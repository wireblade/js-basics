
// let name = 'John Doe';
// console.log(name);

// const interestRate = 0.3;
// let interestRateSecond = 1;
// console.log(interestRate);
// console.log(interestRateSecond);


// let name = 'Bill'; // String Literal
// let age = '30'; // Number Literal
// let isApproved = true; //Boolean Literal
// let firstName = undefined;
// let selectedColor = null;

// let name = 'Bill';
// let age = 30;
// let person = {
//     name: 'Bill',
//     age: 30
// };

// // Dot Notation
// person.name = 'John';

// let selection = 'name';
// // Bracket Notation
// person[selection] = 'Marry';

// console.log(person.name);

// let selectedColors = ['red', 'blue'];
// selectedColors[2] = 1;

// console.log(selectedColors.length);

// Performing a Task
// function greet(name, age) {
//     console.log(`Hello my Name is ${name} and my age is ${age}`);
// }

// greet('bill', 30)

// Calculating a value
// function square(number){
//     return number * number;
// }

// console.log(square(2));

// const s = 'Hello World!';
// const d = 'technology, computers, IT, code, programmers';

// console.log(s.length);
// console.log(s.substring(0, 5).toUpperCase())
// console.log(s.split(''));
// console.log(d.split(', '));

// // Arrays - variables that hold multiple values

// const numbers = new Array('1,2,3,4,5');
// console.log(numbers);

// const fruits = ['apples', 'oranges', 'pears'];
// fruits.push('mango');
// fruits.unshift('strawberries');
// fruits.pop();

// console.log(Array.isArray(fruits));
// console.log(fruits.indexOf('oranges'));

// console.log(fruits);


// const person = {
//     firstName: 'John',
//     lastName: 'doe',
//     age: 30,
//     hobbies: ['music', 'movies', 'sports'],
//     address:  {
//         street: '50 main st.',
//         city: 'Boston',
//         state: 'MA'
//     }
// }
 
// console.log(person.hobbies[1]);

// const { firstName, lastName, address :{city} } = person;

// console.log(city);



// console.log(person);


// Single element
// console.log(document.getElementById('my-form'));
// console.log(document.querySelector('h1'));


// Multiple element
// console.log(document.querySelectorAll('.item'));
// console.log(document.getElementsByClassName('item'));
// console.log(document.getElementsByTagName('li'));

// const items = document.querySelectorAll('.item');

// items.forEach((item) => console.log(item));


// const ul = document.querySelector('.items');

// // ul.remove();
// // ul.lastElementChild.remove();
// ul.firstElementChild.textContent = 'hello';
// ul.children[1].innerText = 'bill';
// ul.lastElementChild.innerHTML = '<h1>Hello!</h1>';


// const btn = document.querySelector('.btn');

// // btn.addEventListener('click', (e) => {
// //     e.preventDefault();
// //     console.log(e.target.className);
// // });

// btn.addEventListener('mouseout', (e) => {
//     e.preventDefault();
//     document.querySelector('#my-form')
//     .style.background = '#ccc';
//     document.querySelector('body').classList.add('bg-dark');
//     document.querySelector('.items').lastElementChild.innerHTML = 'hello';
// } );

const myForm = document.querySelector('#my-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const msg = document.querySelector('.msg');
const userList = document.querySelector('#users');



myForm.addEventListener('submit', onSubmit);

function onSubmit(e){
    e.preventDefault();

    if(nameInput.value === '' || emailInput === ''){
        msg.classList.add('error');
        msg.innerHTML = 'error please enter at least one on the field';

        setTimeout(() => msg.remove(), 3000);
    } else {
        const li = document.createElement('li');

        li.appendChild(document.createTextNode(`${nameInput.value} : ${emailInput.value}`));

        userList.appendChild(li);

        // clear fields

        nameInput.value = '';
        emailInput.value = '';
        
    }
}
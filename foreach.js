const numbers=[1,2,3,4,5];
numbers.forEach((num)=>console.log(num));
const newnumbers=[1,2,3];
const doubled=[];
newnumbers.forEach((num)=>doubled.push(num*2));
console.log(doubled);
const users=[
    { name:"Lillyy",active:false},
    { name:"Milliee",active:false},
    { name:"Eleee",active:false},
];
users.forEach((user)=>(user.active=true));
console.log(users);
const userDetails=[
    { name:"Lillyy",email:"lillyy@gmail.com"},
    { name:"Milliee",email:"milliee@gmail.com"},
    { name:"Eleee",email:"eleee@gmail.com"},
];
const notifications=[];
userDetails.forEach((user=> {
    notifications.push(`Email sent to $
        `)
}))
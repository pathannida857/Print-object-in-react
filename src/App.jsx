// import College from "./college";

// const App =()=>{
//   return(
//     <>
//     <h1> welcome to bhopal</h1>
//     <College nm="miracle" fs="9651" city="bhopal"/>
//     </>
//   )
// }


// export default App;

// import MyName from "./MyName";

// const name="nida";
// const city="nagpur";
// const age=22;

// const App =()=>{
//   return(
//     <>
//     <h1> welcome to bhopal</h1>
//     <MyName nm={name} age={age} city={city}/>
//     </>
//   )
// }


// export default App;



import Student from "./Student";
const stu={
  "rollno":212,
  "name":"nida",
  "city":"pune"


}
const App =()=>{
  return(
    <>
    <h1> welcome to bhopal</h1>
    <Student rno={stu.rollno} nm={stu.name} ct={stu.city}/>
    </>
  )
}


export default App;





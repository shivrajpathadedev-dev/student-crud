const cl=console.log;

const tableBody=document.getElementById("tableBody");
const btnsubmit=document.getElementById("btnsubmit");
const btnUpdate=document.getElementById("btnUpdate");
const fname=document.getElementById("fname");
const lname=document.getElementById("lname");
const email=document.getElementById("email");
const contact=document.getElementById("contact");
const stdform=document.getElementById("stdform");

function snackbar(msg){
    Swal.fire({
    title :msg,
    icon:'success',
    timer: 3000
  })
}
const stdArr = [
  {
    
    fname: "may",
    lname: "Doe",
    email: "May@gmail.com",
    contact: "9876543210",
    stdid: "a1b2c3d4-1a2b-4c5d-9e10-111213141516"
  },
  { 
    fname: "Shivraj",
    lname: "Pathade",
    email: "shivrajpathade14@gmail.com",
    contact: "9108092664",
    stdid: "b2c3d4e5-2b3c-4d6e-8f11-212223242526"
  },
  {
    
    fname: "june",
    lname: "Doe",
    email: "june@gmail.com",
    contact: "9988776655",
    stdid: "c3d4e5f6-3c4d-4e7f-9a12-313233343536"
  },
  {
    fname: "rohit",
    lname: "sharma",
    email: "Rohit@gmail.com",
    contact: "9012345678",
    stdid: "d4e5f6a7-4d5e-4f8a-bc13-414243444546"
  }
];

//create table using templete literals.

function createTable(arr){
   let result=``

   arr.forEach((ele,i)=>{
       result+=`
        <tr id="${ele.stdid}">

                                    <td>${i+1}</td>
                                    <td>${ele.fname} ${ele.lname}</td>
                                    <td>${ele.email}</td>
                                    <td>${ele.contact}</td>
                                    <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                    <td><i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i></td>
                                </tr>`
   })
   tableBody.innerHTML=result;
}
   const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

function onbtnsubmit(eve){
  cl("clicked")
  eve.preventDefault();
   let obj= {
     fname:fname.value ,
    lname: lname.value,
    email: email.value,
    contact:contact.value,
    stdid:uuid()
  }
  stdform.reset();
  stdArr.push(obj)
 
  let tr=document.createElement('tr')
  tr.id=obj.stdid; 
  tr.innerHTML=`                    <td>${stdArr.length}</td>
                                    <td>${obj.fname} ${obj.lname}</td>
                                    <td>${obj.email}</td>
                                    <td>${obj.contact}</td>
                                    <td><i onclick="onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                    <td><i onclick="onRemove(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i></td>`

tableBody.append(tr)

snackbar(`New Student ${obj.fname} ${obj.lname} is Added Successfully !!!`,)

}


/// function for remove
function onRemove(eve){
 let REMOVE_ID=eve.closest('tr').id;
  cl(REMOVE_ID)
  let getconfirm = confirm("are you sure the remove the student")
  if(getconfirm){
    //remove in database means array
    let getindex=stdArr.findIndex(i=>i.stdid===REMOVE_ID)
    let stdArr=stdArr.splice(getindex, 1)
    //remove in ui
    eve.closest('tr').remove()
    //now set sr.no
    let altltds=[...document.querySelectorAll("#tableBody tr td:first-child")]
    // cl(altltds);
    altltds.forEach((td, i)=>td.innerText = i+1)

     snackbar(`The Student ${std[0].fname} ${std[0].lname} is Removed Successsfully !!!`)
  }
}

//now functionality for the edit icon

let EDIT_ID
function onEdit(eve){

   EDIT_ID = eve.closest('tr').id;

  let EDIT_OBJ=stdArr.find((arr)=>arr.stdid === EDIT_ID)

  fname.value=EDIT_OBJ.fname;
  lname.value=EDIT_OBJ.lname;
  email.value=EDIT_OBJ.email;
  contact.value=EDIT_OBJ.contact;
  

  btnsubmit.classList.add('d-none');
  btnUpdate.classList.remove('d-none');

}
//update the data into the array as well as UI
function onUpdatebtn(eve){
  // cl("cc")
  let UPDATE_OBJ={
    fname :  fname.value,
     lname : lname.value,
      email : email.value,
       contact :  contact.value,
       stdid: EDIT_ID
  }
  stdform.reset()
  let getindex=stdArr.findIndex(c=>c.stdid===EDIT_ID)
//   cl(getindex)
stdArr[getindex]=UPDATE_OBJ;

let tr=[...document.getElementById(EDIT_ID).children]

tr[1].innerText=`${UPDATE_OBJ.fname} ${UPDATE_OBJ.lname}`
tr[2].innerText= UPDATE_OBJ.email
tr[3].innerText=UPDATE_OBJ.contact
 
btnsubmit.classList.remove('d-none');
btnUpdate.classList.add('d-none');
 
snackbar(` The Student ${UPDATE_OBJ.fname} ${UPDATE_OBJ.lname} is Updated Successfully !!!`)
}

createTable(stdArr);

stdform.addEventListener('submit',onbtnsubmit)
btnUpdate.addEventListener('click',onUpdatebtn)

































































































































































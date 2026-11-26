const studentName="your name";
const age=23;
const cgpa=3.2;
const hasPaidFee=true;
if(age>=18 && hasPaidFee){
    console.log("Student Name : " + studentName);
    console.log("Registration : Allowed");

    if(cgpa>=3.5){
       console.log("Excellent Student"
       );
    }
    else if(cgpa>=3.0 && cgpa<3.5){
         console.log("Good Student");
   }
   else if(cgpa>=2.0 && cgpa<3.0){
     console.log("Average Student");
 }
   else {
    console.log("Academic Warning");
  }
} 
else{
    console.log("Registration : Not Allowed");
}
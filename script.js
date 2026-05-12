
function calculateResult() 
{

    let m1= Number(document.getElementById("m1").value) || 0;
    let m2 = Number(document.getElementById("m2").value) || 0;
    let m3 = Number(document.getElementById("m3").value) || 0;
    let m4 = Number(document.getElementById("m4").value) || 0;
    let m5= Number(document.getElementById("m5").value) || 0;

 if (m1 == 0 && m2 == 0 && m3 == 0 && m4 == 0 && m5 == 0) {
        alert("Mark podunga boss 😂");
        document.getElementById("result-selector").style.display = "none";
        return; // 
    
 }
    let total = m1 + m2 + m3 + m4 + m5;

    let avg = (total / 5).toFixed(1); 


    let grade = "";

    if (m1 < 35 || m2 < 35 || m3 < 35 || m4 < 35 || m5 < 35)
         {
        grade = "Fail";
     }
    else if (avg >= 90)
         {
             grade = "A+"; 
            } 
    else if (avg >= 80) 
        {
             grade = "A"; 
            } 
    else if (avg >= 70) 
        { 
            grade = "B";
        } 
    else if (avg >= 60) 
        { 
            grade = "C";
         } 
    else if (avg >= 50) 
        { 
            grade = "D"; 
        } 
    else if (avg >= 35) 
        { 
            grade = "Pass"; 
        } 
    else { 
        grade = "Fail"; 
    }
    

    document.getElementById("totaldisplay").innerText = total + "/500" ;
    document.getElementById("avgdisplay").innerText = avg + "%" ;
    document.getElementById("gradedisplay").innerText = grade;


 document.getElementById("result-selector").style.display="block";

}
function clearform()
{
document.getElementById("m1").value="";
document.getElementById("m2").value="";
document.getElementById("m3").value="";
document.getElementById("m4").value="";
document.getElementById("m5").value="";


document.getElementById("totaldisplay").innerText = "0";
    document.getElementById("avgdisplay").innerText ="0%";
    document.getElementById("gradedisplay").innerText = "-";
 document.getElementById("result-selector").style.display="block";

}


    



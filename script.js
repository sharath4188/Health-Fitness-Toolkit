// body fat calculator ----------------------------------------------------------------------------------
function calculate(){
    let gender1=document.querySelector('input[name="gender"]:checked')?.value;
    let sex=(gender1==="male")?1:0; 
    console.log(sex);
    let inputage = document.getElementById('age1').value;
    let inputweight=document.getElementById('weight1').value;
    let inputheight=document.getElementById('height1').value;
    let BM=inputheight*inputheight
     let BMI=inputweight/BM
     let  BF= 1.20*BMI+0.23*inputage -10.8*sex-5.4
     let category;
       if (gender1=="male") {
                if (BF< 6) { category = "Essential Fat"; emoji = "🏃"; }
                else if (BF < 14) { category = "Athletic"; emoji = "💪"; }
                else if (BF < 18) { category = "Fitness"; emoji = "✨"; }
                else if (BF < 25) { category = "Average"; emoji = "👍"; }
                else { category = "Above Average"; emoji = "⚠️"; }
            } else {
                if (BF < 14) { category = "Essential Fat"; emoji = "🏃"; }
                else if (BF < 21) { category = "Athletic"; emoji = "💪"; }
                else if (BF < 25) { category = "Fitness"; emoji = "✨"; }
                else if (BF < 32) { category = "Average"; emoji = "👍"; }
                else { BF = "Above Average"; emoji = "⚠️"; }
            }
     document.getElementById("result1").innerHTML = " Body fat is ~ "+""+Math.round(BF)+"%"+"(" +category +emoji +")"

}

// calorie reqirement estimator --------------------------------------------------------------------------------------------------------------

function calculate2(){
    let genders=document.querySelector('input[name="gender2"]:checked')?.value;
     let sx =(genders==="male2")?1:0; 
     let activity1=document.getElementById('activity').value;
     let act;
    if(activity1==="sedentary"){act=1.2;}
    else if(activity1==="moderate"){ act=1.55; }
    else if (activity1==="very-active"){ act=1.9;}
   
    let inputage2=document.getElementById('age2').value
    let inputweight2=document.getElementById('weight2').value
    let inputheight2=document.getElementById('height2').value
    if(sx== 1){ 
        let bmr = 66+(13.7*inputweight2)+((5*inputheight2)*100)-(6.8*inputage2);
        let result=bmr*act 
        document.getElementById("result2").innerHTML = "🎯 "+""+Math.round(result) +" "+"cal/day"
    }
    else if(sx== 0){
        let bmr=655+(9.6*inputweight2)+1.8*(inputheight2*100)-(4.7*inputage2);
         let result=bmr*act 
        document.getElementById("result2").innerHTML = "🎯"+""+Math.round(result) +" "+"cal/day"
    }

}

// water intake calculator card------------------------------------------------------------------------------------------------------------


function calculate3() {
     let genders=document.querySelector('input[name="gender3"]:checked')?.value;
     let s =(genders==="male3")?1:0; 
    let ac;
    let activity2=document.getElementById('activity2').value
     if(activity2==="sedentary"){ac=1.0;}
    else if(activity2==="moderate"){ ac=1.2; }
    else if (activity2==="very-active"){ ac=1.4;}
    let inputweight3=document.getElementById('weight3').value

    if(s== 1){ 
        let wn= 35*inputweight3
        let re=wn*ac
        let result3=re/1000
        document.getElementById("result3").innerHTML = "💧"+"  "+Math.round(result3) +"L" +"  "+"(perday)"
    }
    else if(s== 0){
        let wn=31*inputweight3
        let re=wn*ac
        let result3=re/1000
        document.getElementById("result3").innerHTML = "💧"+"  "+Math.round(result3) +"L" +"  "+"(perday)"
    }
}
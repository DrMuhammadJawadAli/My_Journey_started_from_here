const bmi = 24;

if ( bmi <= 18.6) {

console.log( ` This is  ${bmi}  Under weight  becaue its less than 18.6`);
}
       else if (bmi >= 18.6 && bmi <=24.9) {
            console.log(` This is  ${bmi}  Normal Range becaue Normal Range = 18.6 and 24.9`);
         
        } else if (bmi >= 24.9 ) {
          console.log(` This is  ${bmi} because Over weight = Greater than 24.9`);
         

        } else {
            console.log(`please gave me the valid value you are making the mistake`);
         
        }
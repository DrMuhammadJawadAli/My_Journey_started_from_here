const form = document.querySelector('form')
form.addEventListener('submit', function (e) {
    e.preventDefault()

    const height = parseInt(document.querySelector('#height').value)
    const Weight = parseInt(document.querySelector('#Weight').value)
    const result = document.querySelector('#result')


    if (height === '' || isNaN(height) || height === null || height < 0) {
        result.innerHTML = `please gave me the valid ${height}`
    } else if (Weight === '' || isNaN(Weight) || Weight === null || Weight < 0) {
        result.innerHTML = `please gave me the valid ${Weight}`

    } else {
        const bmi = ((Weight / ((height * height) / 1000)).toFixed(2))
        //shoe the result
        result.innerHTML = `<span>${bmi}</span>`;
// i am making the mistake in making the condtions will resolve it with internet soon inshallah .

// i solved it without internet and without any ai tool and the problem is about the i am adding these "``"  so thats why code is not working (`bmi<= 18.6`)
        const myResultFinal = document.querySelector('#myResultFinal');


        if (bmi<= 18.6) {

            myResultFinal.innerHTML = ` This is  ${bmi}  Under weight  becaue its less than 18.6`
        }
        else if (bmi >= 18.6 && bmi <=24.9) {
            myResultFinal.innerHTML = ` This is  ${bmi}  Normal Range becaue Normal Range = 18.6 and 24.9`

        } else if (bmi >= 24.9 ) {
            myResultFinal.innerHTML = ` This is  ${bmi} because Over weight = Greater than 24.9`

        } else {
            myResultFinal.innerHTML = `please gave me the valid value you are making the mistake`
        }
    }

})




const form = document.querySelector('form');
// this usecase will give you empty value
// const height = parseInt(document.querySelector('#height').value)

form.addEventListener('submit', function(e){
    e.preventDefault()

    const height = parseInt(document.querySelector('#height').value)
    const weight = parseInt(document.querySelector('#weight').value)
    const results = document.querySelector('#results');
    // const total = height + weight
    // results.innerHTML = total

    if (height === "" || height < 0 || isNaN(height)) {
        results.innerHTML = `Please give a valid height ${height}`
    } else if (weight === "" || weight < 0 || isNaN(weight)) {
        results.innerHTML = `Please give a valid weight ${weight}`
    } else {
        const bmi = (weight / ((height*height)/10000)).toFixed(2)
        //Show the result

        results.innerHTML = `<span>${bmi}</span>`

        if (bmi < 18.6) {
            results.innerHTML = `${bmi} Under Weight`
        } else if(bmi < 24.9) {
            results.innerHTML = `${bmi} Normal Range`
        } else if(bmi > 24.9) {
            results.innerHTML = `${bmi} Overweight`
        }
    }
})
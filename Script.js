const dropdown = document.querySelectorAll(".selectcont select")
const btn = document.querySelector("button")
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")

window.addEventListener("load",()=>{exchangerate()}
    

)

for (select of dropdown) {
    for (currcode in countryList) {
        let newopt = document.createElement("option")
        newopt.innerText = currcode
        newopt.value = currcode
        if (select.name === "From" && currcode === "USD") {
            newopt.selected = "selected"
        }
        else if (select.name === "To" && currcode === "INR") {
            newopt.selected = "selected"
        }
        select.append(newopt)
    }
    select.addEventListener("change", (evt) => {
        newpic(evt.target)
    })

}

const newpic = (element) => {

    let currcode = element.value
    let concode = countryList[currcode]
    let imgurl = `https://flagsapi.com/${concode}/flat/64.png`
    newimg = element.parentElement.querySelector("img");
    newimg.src = imgurl
}

btn.addEventListener("click", (evt) => {
    evt.preventDefault()
    exchangerate()
})


const exchangerate = async () => {
    let amount = document.querySelector(".amount input")
    amtval = amount.value
    if (amount.value == "" || amount.value < 0) {
        amount.value = "1"
        amtval = 1
    }
try {
    const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromcurr.value.toLowerCase()}.json`

    let response = await fetch(URL)
    let data = await response.json()
    let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()]
    let finlamt = (amtval * rate).toFixed(3)
    console.log(finlamt)
    msg.innerText = `${amtval} ${fromcurr.value} = ${finlamt} ${tocurr.value}`

} catch (error) {
    msg.innerText = `Something Went Wrong}`
}
    
}



const dropdown = document.querySelectorAll(".dropdown select")
const btn = document.querySelector("button")
const fromCurr = document.querySelector(".from select")
const toCurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")

window.addEventListener("load", () => {
  updateexchangerate()
})

for (select of dropdown) {
  for (currcode in countryList) {
    let newopt = document.createElement("option");
    newopt.innerText = currcode;
    newopt.value = currcode

    if (select.name === "From" && currcode === "USD") {
      newopt.selected = "selected";
    }
    else if (select.name === "To" && currcode === "INR") {
      newopt.selected = "selected";
    }
    select.append(newopt);
  }
  select.addEventListener("change", (evt) => {
    updateflag(evt.target)
  })
}

const updateflag = (element) => {

  let currcode = element.value
  let concode = countryList[currcode];
  let newsrc = `https://flagsapi.com/${concode}/flat/64.png`;
  newimg = element.parentElement.querySelector("img");
  newimg.src = newsrc

}

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  updateexchangerate()
})

const updateexchangerate = async () => {
  let amount = document.querySelector(".amount input")
  let amtvalue = amount.value
  if (amtvalue == "" || amtvalue < 1) {
    amtvalue = 1
    amount.value = "1"
  }
  // console.log(amtvalue)
  // console.log(fromCurr.value,toCurr.value)
  try {
    const newURL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(newURL)
    let data = await response.json()
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]
    let finalamt = ((rate) * (amtvalue)).toFixed(2)

    msg.innerText = `${amount.value} ${fromCurr.value} = ${finalamt} ${toCurr.value}`
  } catch (error) {
    msg.innerText = `Something went wrong `

  }


}

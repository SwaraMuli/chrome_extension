let myLeads = []
// myLeads = JSON.parse(myLeads)
// myLeads.push("www.lead.com")
// myLeads = JSON.stringify(myLeads)
// console.log(typeof myLeads)

const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")

localStorage.getItem
inputBtn.addEventListener("click" , function(){
    myLeads.push(inputEl.value)
   inputEl.value = ""
    localStorage.setItem("myLeads" , JSON.stringify(myLeads))
   renderLeads()
})

function renderLeads(){
    let listItems = ""
    for (let i = 0 ; i < myLeads.length ; i++){
         listItems += `
         <li> 
            <a target='_blank' href='${myLeads[i]}'>
                ${myLeads[i]} 
            </a>
         </li>
        `
        
    
    
         // const li = document.createElement("li") //create element
    // li.textContent = myLeads[i]  //set text content
    // ulEl.append(li)  // append to ul
    }
    ulEl.innerHTML = listItems
}
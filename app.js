// ❌️
const todos = document.querySelector('#todo')
const ul = document.querySelector(".ra")
const ull = document.querySelector(".re")
const mesg = document.querySelector(".mesg")
const sbt = document.querySelector(".sbt")
const mes = document.querySelector(".mes")

sbt.addEventListener("click", (e) => {
if (todos.value === ``) return 
   const del = document.createElement("p")
    e.preventDefault();
    const li = document.createElement("li");
    
    
    li.textContent = todos.value;
    ul.appendChild(li);
    todos.value = ``;
    mes.classList.add("added")
    li.appendChild(del)
    del.innerText = `❌️`
    del.classList.add("del")
    
    mes.innerHTML = `<p>Todo Added</p>`;
    mes.style.display = `block`
    setTimeout(() => {
        mes.innerHTML = ``;
        mes.style.display = `none`
    },3000)
    li.classList.add("list")
    li.addEventListener("click", () => {
    
    if (li.parentElement === ul) {
            ull.appendChild(li)
            li.classList.add("done")
            mes.classList.add("done")
    mes.innerHTML = `<p>Todo Completed</p>`;
    mes.style.display = `block`
    setTimeout(() => {
    mes.classList.remove()
        mes.innerHTML = ``;
        mes.style.display = `none`
    },3000)
        }else{
        
            ul.appendChild(li)
            li.classList.remove("done")
            mesg.classList.add("added")
    mesg.innerHTML = `${li.textContent}  Added back`;
    mesg.style.display = `block`
    setTimeout(() => {
        mesg.innerHTML = ``;
        mesg.style.display = `none`
    },3000)
        }  
});
del.addEventListener("click", (e) => {
    e.stopPropagation()
        li.remove()
        
        mesg.style.display = `block`
        mesg.classList.add("removed")
        mesg.innerHTML = `<p>Todo Removed</p>`
        setTimeout(() => {
           
            mesg.innerHTML = ``;
            
            mesg.style.display = `none`
        }, 3000)
    })
})
todos.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sbt.click()
})

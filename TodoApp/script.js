const arr = [];
function add() {
    let inputValue = document.querySelector("#inputTag").value;
    let dateValue = document.querySelector("#dateTag").value;
    const todo = {
        name: "",
        date: ""
    }
    todo.name = inputValue;
    todo.date = dateValue;
    arr.push(todo);
    console.log(arr);
    document.querySelector("#inputTag").value = '';
    document.querySelector("#dateTag").value = '';
    dispaly();
    



}
function dispaly(){
    let result="";
    for (let i = 0; i < arr.length; i++) {
        result += `<p>${arr[i].name} &nbsp     &nbsp      ${arr[i].date}  &nbsp <button onclick="del(${i})" id="delete">delete</button></p> `

    }

    document.querySelector("div").innerHTML = result;
}


function del(idx){

    arr.splice(idx,1);
    dispaly();

    
}
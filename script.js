var MyForm = document.getElementById("MyForm");
var MyInput = document.getElementById("MyInput");
var MyItem = document.getElementById("MyItem");
MyForm .addEventListener("submit",function(event){
    event.preventDefault();
    if(MyInput.Value.Trim !==""){
        createItem(MyInput.value);
    }
});
function createItem(InputItems){
    var li = document.createElement("li")
    li.textContent = inputItems + "";
    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click",function(event){
        li.remove()
    });
    li.appendChild(deleteBtn);
    MyItem.appendChild(li);
    MyInput.value ="";
    MyInput.focus();
}
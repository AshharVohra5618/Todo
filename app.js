console.log('hello')

// var taskInp = document.getElementById("taskInp")
// var list = document.getElementById('list')


// function addtodo(){
//     console.log(taskInp.value)

//     // create li element

//     var li = document.createElement('li')
//     var liTxt = document.createTextNode(taskInp.value)
//     li.setAttribute('class', 'd-flex w-100 justify-content-between p-4 align-items-center list-group-item mt-4')


//     // create for buton

//     var btnDiv = document.createElement('div')
//     btnDiv.setAttribute('class', 'd-flex gap-2')

//     // create button

//     var editBtn = document.createElement('button')
//     editBtn.innerText = 'Edit item'
//     editBtn.setAttribute('class', 'btn btn-info')
//     editBtn.setAttribute('onClick', 'editTodo(this)')


//     var delBtn = document.createElement('button')
//     delBtn .innerText = 'Delete item'
//     delBtn.setAttribute('class', 'btn btn-danger')
//     delBtn.setAttribute('onClick', 'deleteTodo(this)')


//     li.appendChild(liTxt)
//     list.appendChild(li)
//     btnDiv.appendChild(editBtn)
//     btnDiv.appendChild(delBtn)
//     li.appendChild(btnDiv)


// }


// function deleteTodo(ele){
//     console.log('chala', ele.parentNode.parentNode)
//     var li = ele.parentNode.parentNode
//     li.remove()
// }

// function editTodo(e){
//     console.log('edit', e.parentNode.previousSibling)
//     var userPro = prompt('enter item to update')
//     e.parentNode.previousSibling.textContent = userPro
// }



var task = document.getElementById('taskInp')
var list = document.getElementById('list')

function addtodo(){
    console.log(task.value)

    var li = document.createElement('li')
    var liText = document.createTextNode(task.value)
    
    
    li.setAttribute('class', 'd-flex justify-content-between w-100 p-4 mt-2 align-items-center border border-dark')
    // task.setAttribute('class', 'litext')

        // button

    var buttonDiv = document.createElement('div')
     buttonDiv.setAttribute('class', 'd-flex gap-2')
     
    //  again btn

    var editButton = document.createElement('button')
    editButton.innerText = 'edit'
    editButton.setAttribute('class', 'btn btn-info')
    editButton.setAttribute('onclick', 'edtTodo(this)')
    

    var delButton = document.createElement('button')
    delButton.innerText = 'delete'
    delButton.setAttribute('class', 'btn btn-danger')
    delButton.setAttribute('onclick', 'delTodo(this)')

    task.value = ''
    

    li.appendChild(liText)
    list.appendChild(li)
    buttonDiv.appendChild(editButton)
    buttonDiv.appendChild(delButton)
    li.appendChild(buttonDiv)

}

function delTodo(hatado){
    var li = hatado.parentNode.parentNode
    li.remove()

}

function edtTodo(update){
    var user = prompt("enter items to update")
    update.parentNode.previousSibling.textContent = user
}

function deleteAll(){
    if (list.children.length > 0){
alert('you want delete all')
    list.innerHTML = ''
    }
    
}
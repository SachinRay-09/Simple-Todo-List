
const arr3 = JSON.parse(localStorage.getItem('todos')) || [];

rendertodo();

function rendertodo(){
    let todoListHTML='';
    // for(let i =0;i<arr3.length;i++){
    //     // const tododate = document.querySelector('.todo-date').value ;
    //     const todo=arr3[i];
    //     const {name,date} = todo;
    //     const html=`
    //         <div>${name}</div>
    //         <div>${date}</div>
    //         <button class="delete" onclick="
    //             arr3.splice(${i}, 1);
    //             rendertodo();
    //         " >Delete</button>
    //     `;
    //     todoListHTML+=html;
    // }
    arr3.forEach((val, index) => {
        const todo=val;
        const {name,date} = todo;
        const html=`
            <div>${name}</div>
            <div>${date}</div>
            <button class="delete js-delete-button">Delete</button>
        `;
        todoListHTML+=html;
    });
    document.querySelector('.render-todo').innerHTML=todoListHTML;
    document.querySelectorAll('.js-delete-button').forEach((deletebutton, index)=>{
        deletebutton.addEventListener('click',()=>{
            arr3.splice(index, 1);
            rendertodo();
        })
    });
    localStorage.setItem('todos', JSON.stringify(arr3));
}

function addtodo(){
    const name3= document.querySelector('.todo-name3').value;
    const date= document.querySelector('.todo-date').value;
    arr3.push({
        name:name3,
        date
    });
    rendertodo();
    name3.value='';
    date.value='';
};


function keyboard3(event){
    if(event.key=== 'Enter'){
        addtodo();
        document.querySelector('.todo-name3').value = '';
        document.querySelector('.todo-date').value='';
    }
};

const addbuttton = document.querySelector('.addbutton');

addbuttton.addEventListener('click',()=>{
    addtodo();
    document.querySelector('.todo-name3').value = '';
    document.querySelector('.todo-date').value = '';
})
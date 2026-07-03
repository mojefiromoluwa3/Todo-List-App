// this does that
window.addEventListener('load', function(){


    // select elements

    const form = document.querySelector('#new-task-form');
    // this does that
    const input = document.querySelector('#new-task-input');
    const list_el = document.querySelector('#tasks')

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const task = input.value;
        if(task === ''){
            alert('PLease Enter Tasks');
            return;
        }

        //tasks
        const task_el = document.createElement('div');
        task_el.classList.add('task');

        const task_content_el = document.createElement('div');
        task_content_el.classList.add('content')
        
        task_el.appendChild(task_content_el);
        list_el.appendChild(task_el);

        // the input
        const task_input_el = document.createElement('input');
        task_input_el.classList.add('text');
        task_input_el.type = ('text');
        task_input_el.value = task;
        // task_input_el.setAttribute("readonly", "readonly");
        
        task_content_el.appendChild(task_input_el)

        // tasks button(edit and delete button)
        const task_action_el = document.createElement('div')
        task_action_el.classList.add('actions');

        const task_edit_el = document.createElement('button');
        task_edit_el.classList.add('edit');
        task_edit_el.innerHTML = 'Edit';
        task_edit_el.addEventListener("click", function() {
            alert("selected")

        })

        const task_delete_el = document.createElement('button');
        task_delete_el.classList.add('delete');
        task_delete_el.innerHTML = 'Delete';
        task_delete_el.addEventListener('click', function() {
            list_el.removeChild(task_el);
        })
        // task_delete.setAttribute("onclick","delete_task")
        task_action_el.appendChild(task_delete_el)

        task_action_el.appendChild(task_edit_el);

        task_el.appendChild(task_action_el)

        input.value = "";
        // const delete_btn = document.querySelector('#tasks');
        // console.log()
        // console.log(delete_btn)
        // delete_btn.addEventListener('click', function(){
        //     // parent.remove(specificchild)
        //     list_el.remove()
        // });
    })
})
// document.addEventListener('loads') => {
//     tas
// }
function delete_task() {
    alert("delete functuon")
    const task_element = document.querySelector('#task');
    // removeChild(task_element);
}
// setTimeout(delete_task, 5000);
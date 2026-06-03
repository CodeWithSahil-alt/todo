let items = document.querySelectorAll('li');
let dlts = document.querySelectorAll('.dlt');

for (let item of items) {
    item.addEventListener('click', taskComplete);
}

for (let dlt of dlts) {
    dlt.addEventListener('click', dltTask);
}

function taskComplete(event) {
    this.classList.toggle('item-done');
    this.querySelector('.task-text').classList.toggle('text-done');
    this.querySelector('.check').classList.toggle('checkout'); this.querySelector('.check').classList.toggle('checkin');
    let edit = this.querySelector('.edit');
    if (edit.classList.toggle('edit-off')) {edit.disabled=true};
}

function dltTask(event) {
    event.stopPropagation();
    this.parentElement.remove()
}
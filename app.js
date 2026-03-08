let postForm = document.getElementById('postForm');
let titleControl = document.getElementById('title');
let bodyControl = document.getElementById('body');
let userIdControl = document.getElementById('userId');
let addbtn = document.getElementById('addbtn');
let updatebtn = document.getElementById('updatebtn');


let postContainer = document.getElementById('postContainer');

let BASE_URL = `https://jsonplaceholder.typicode.com/`;
let POST_URL = `${BASE_URL}/posts`
let arr = [];
function createTemplating(arr) {

    let result = '';
    arr.forEach(post => {
        result += ` <div class="col-md-4 mb-4" id="${post.id}">
                <div class="card h-100">
                    <div class="card-header">
                        <h6 class="text-center">${post.title}</h6>
                    </div>
                    <div class="card-body">
                        <p>${post.body}
                        </p>
                           <p class="m-0">${post.userId}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)" class="btn btn-sm btn-outline-primary">EDIT</button>
                        <button onclick="onRemove(this)" class="btn btn-sm btn-outline-danger">REMOVE</button>
                    </div>
                </div>
            </div>`
    });

    postContainer.innerHTML = result
}
createTemplating(arr);


function fetchdata() {
    let xhr = new XMLHttpRequest();
    xhr.open('GET', POST_URL, true);
    xhr.send();
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            arr = JSON.parse(xhr.response);

            createTemplating(arr);

        } else {
            Swal.fire({
                text: 'something went wrong!!!!!!',
                icon: 'error',
                timer: '1400'
            })
        }
    }
}
fetchdata();

function onpostaddbtn(eve) {
    eve.preventDefault();

    let postObj = {
        title: titleControl.value,
        body: bodyControl.value,
        userId: userIdControl.value
    }
    console.log(postObj);
    let xhr = new XMLHttpRequest();
    xhr.open('POST', POST_URL, true);
    xhr.send(JSON.stringify(postObj));
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status <= 299) {
            let data = JSON.parse(xhr.response);
            console.log(data);

            let col = document.createElement('div');
            col.className = 'col-md-4 mb-4';
            col.id = data.id;
            col.innerHTML = `  <div class="card h-100">
                    <div class="card-header">
                        <h6 class="text-center">${postObj.title}</h6>
                    </div>
                    <div class="card-body">
                        <p class="m-0">${postObj.body}
                        </p>
                           <p class="m-0">${postObj.userId}
                        </p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button onclick="onEdit(this)"  class="btn btn-sm btn-outline-primary">EDIT</button>
                        <button onclick="onRemove(this)"  class="btn btn-sm btn-outline-danger">REMOVE</button>
                    </div>
                </div>`
            postContainer.prepend(col);
            Swal.fire({
                text: 'post added successfully!!!!!!',
                icon: 'success',
                timer: '1400'
            })
            postForm.reset();

        } else {
            Swal.fire({
                text: 'something went wrong!!!!!!',
                icon: 'error',
                timer: '1400'
            })
        }
    }

}

function onEdit(ele) {

    let EditId = ele.closest('.col-md-4').id;

    localStorage.setItem('EditId', EditId);

    let EDIT_URL = `${BASE_URL}/posts/${EditId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('GET', EDIT_URL, true);
    xhr.send();

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            let data = JSON.parse(xhr.response);

            titleControl.value = data.title;
            bodyControl.value = data.body;
            userIdControl.value = data.userId;

            addbtn.classList.add('d-none');
            updatebtn.classList.remove('d-none');

        } else {

            Swal.fire({
                text: 'Something went wrong!',
                icon: 'error',
                timer: 1400
            });

        }
    }
}
function onupdate() {

    let updatedId = localStorage.getItem('EditId');

    let updatedObj = {
        title: titleControl.value,
        body: bodyControl.value,
        userId: userIdControl.value,
        id: updatedId
    };

    let UPDATE_URL = `${BASE_URL}/posts/${updatedId}`;

    let xhr = new XMLHttpRequest();
    xhr.open('PATCH', UPDATE_URL, true);

    xhr.setRequestHeader("Content-type", "application/json; charset=UTF-8");

    xhr.send(JSON.stringify(updatedObj));

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            let data = JSON.parse(xhr.response);

            let col = document.getElementById(updatedId);

            col.querySelector('.card-header h6').innerText = data.title;
            col.querySelector('.card-body p').innerText = data.body;
            col.querySelector('.card-body p:last-child').innerText = data.userId;

            Swal.fire({
                text: 'Post updated successfully!',
                icon: 'success',
                timer: 1400
            });

            postForm.reset();
            localStorage.removeItem('EditId');

            addbtn.classList.remove('d-none');
            updatebtn.classList.add('d-none');

        } else {

            Swal.fire({
                text: 'Update failed!',
                icon: 'error',
                timer: 1400
            });

        }
    }
}
function onRemove(ele) {


    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {



            let RemoveId = ele.closest('.col-md-4').id;
            let removeulr = `${BASE_URL}/posts/${RemoveId}`

            let xhr = new XMLHttpRequest()
            xhr.open('DELETE', removeulr, true)
            xhr.send()
            xhr.onload = function () {
                if (xhr.status >= 200 && xhr.status <= 299) {

                    ele.closest('.col-md-4').remove();

                } else {
                    console.log('jd')
                }

                console.log(RemoveId);

            }
            Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success"
            });
        }
    });

}


postForm.addEventListener('submit', onpostaddbtn)
updatebtn.addEventListener('click', onupdate)





































const users= [
    {
        "name":"John Doe",
        "gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "gender":"Female",
        "image":"jane.png"
    }
]
var curId=0;
function toggleUser(){
    curId=(curId+1) % users.length;
    const userImage=document.getElementById("image");
    const userName=document.getElementById("name");
    const userGender=document.getElementById("gender");

    userImage.src=users[curId].image;
    userName.innerHTML=users[curId].name;
    userGender.innerHTML=users[curId].gender;
}

function randomUser(){
    fetch("https://www.randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
         const userImg = document.getElementById("image");
        const userName = document.getElementById("name");
        const userGender = document.getElementById("gender");

        userImg.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first +" "+ data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
    })
    .catch(function(err){
        console.log(err.message);
    })
}

function myRandomUser(){
    fetch("http://localhost:3000/api/users/random")
    .then(function(res){
        return res.json();
    })
    .then(function(data){

        const userImg = document.getElementById("image");
        const userName = document.getElementById("name");
        const userGender = document.getElementById("gender");

        userImg.src = data.image;
        userName.innerHTML = data.name;
        userGender.innerHTML = data.gender;

    })
    .catch(function(err){
        console.log(err.message);
    });
}
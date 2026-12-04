const express=require('express');
const app=express();
app.use(express.json());
const port =process.env.PORT || 3000;
app.use(express.static('frontend'));

var users = [
    {
        "id": 1,
        "name": "John Doe",
        "gender": "Male",
        "image": "john.png"
    },
    {
        "id": 2,
        "name": "Jane Doe",
        "gender": "Female",
        "image": "jane.png"
    }
];

var nextId=3;

function findIndex(id){
    for(var i=0;i<users.length;i++){
    if(users[i].id === id){
        return i;
    }
}
    return -1;
}
app.get("/api/users",function(req,res){
    return res.status(200).json(users);

});

app.get("/api/users/random", function(req, res) {

    if(users.length === 0){
        return res.status(404).json({
            message: "No users available"
        });
    }

    var randomIndex = Math.floor(Math.random() * users.length);

    return res.json(users[randomIndex]);

});

app.get("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index = findIndex(id);
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    else{
    return res.json(users[index]);
    }

});

app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index = findIndex(id);
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({
            "message": "Updated",
            "UpdatedUser": users[index]
    });
})

app.post("/api/users",function(req,res){
    if( !req.body.name || !req.body.gender){
        return res.status(400).json({
            "message":"Name and gender are mandatory to create a new user"
        });
    }
    var newUser={
        "id":nextId++,
        "name": req.body.name,
        "gender": req.body.gender,
        "image": req.body.image
    }
    users.push(newUser);
    return res.status(201).json({
        "message":"New user is created",
        "createdUser":newUser
    })
})
app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index = findIndex(id);
    if(index === -1){
        return res.status(404).json({
            "message":"User not found with id: "+id
        });
    }
    users.splice(index,1);
    return res.status(200).json({
            "message": "Deleted",
    });


})

app.listen(port,function(){
    console.log("Server is running on :http://localhost:" + port);
});


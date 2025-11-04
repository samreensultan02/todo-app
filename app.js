// Firebase Config
var firebaseConfig = {
  apiKey: "AIzaSyCr64UGk3VvpOQTCDJCubd0TeyeLoNTNEc",
  authDomain: "todo-app-48c0b.firebaseapp.com",
  databaseURL: "https://todo-app-48c0b-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "todo-app-48c0b",
  storageBucket: "todo-app-48c0b.firebasestorage.app",
  messagingSenderId: "251658627443",
  appId: "1:251658627443:web:ccf7c02adb4d3bcee0fd06"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
var db = firebase.database();

var taskInput = document.getElementById("taskInput");
var taskList = document.getElementById("taskList");

//  Add Task
function addTask() {
  var taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  var newTaskRef = db.ref("tasks").push();
  var task = {
    id: newTaskRef.key,
    text: taskText,
  };
  newTaskRef.set(task);

  taskInput.value = "";
}

// Display Tasks
db.ref("tasks").on("value", function(snapshot) {
  taskList.innerHTML = "";
  snapshot.forEach(function(childSnapshot) {
    var task = childSnapshot.val();

    var li = document.createElement("li");
    li.textContent = task.text;

    var editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function() {
      var newText = prompt("Edit your task:", task.text);
      if (newText && newText.trim() !== "") {
        db.ref("tasks/" + task.id).update({ text: newText.trim() });
      }
    };

    var delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function() {
      db.ref("tasks/" + task.id).remove();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
});

// Delete All Tasks
function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    db.ref("tasks").remove();
  }
}
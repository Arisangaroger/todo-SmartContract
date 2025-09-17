// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract ToDo {

  struct Task{
    uint256 id;
    string content;
    bool completed;
    uint256 timestamp;
  }
   mapping(address => Task[]) public userTasks;
   mapping(address => uint256) public taskCount;

   event TaskCreated(address indexed user, uint256 id, string content);
   event TaskCompleted(address indexed user, uint256 id);
   event TaskDeleted(address indexed user, uint256 id);

   function createTask(string memory _content) public {
  require(bytes(_content).length > 0 , "Task content cannot be empty");
 
 uint256 taskId = taskCount[msg.sender] ;

 userTasks[msg.sender].push(Task(
  taskId,
  _content,
  false,
  block.timestamp
 )) ;

 taskCount[msg.sender]++;
 emit TaskCreated(msg.sender, taskId, _content);

   }

   function toggleTask(uint256 _taskId) public {
    require(_taskId < userTasks[msg.sender].length, "Task does not exist");

    userTasks[msg.sender][_taskId].completed = !userTasks[msg.sender][_taskId].completed;

    if(userTasks[msg.sender][_taskId].completed) {
      emit TaskCompleted(msg.sender, _taskId);
    }

   }

function deleteTask(uint256 _taskId)  public {
  require(_taskId < userTasks[msg.sender].length, "Task does not exist");

  uint256 lastTaskIndex = userTasks[msg.sender].length- 1;

  userTasks[msg.sender][_taskId] = userTasks[msg.sender][lastTaskIndex];
  userTasks[msg.sender][_taskId].id = userTasks[msg.sender][lastTaskIndex].id;
  userTasks[msg.sender].pop();

  emit TaskDeleted(msg.sender, _taskId);


}
function getTasks() public view returns (Task[] memory) {
  return userTasks[msg.sender];
}

function getTaskCount() public view returns (uint256) {
  return userTasks[msg.sender].length;
}
}




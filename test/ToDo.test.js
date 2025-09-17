const {ethers} = require('hardhat');
const {expect} = require('chai');

describe("TodoList", function () {
  let TodoList, todoList, owner, addr1;

  beforeEach(async function () {
    TodoList = await ethers.getContractFactory("ToDo");
    [owner, addr1] = await ethers.getSigners();
    todoList = await TodoList.deploy();
  });

  it("Should create a new task", async function () {
    await todoList.createTask("Learn Solidity");
    const tasks = await todoList.getTasks();
    expect(tasks.length).to.equal(1);
    expect(tasks[0].content).to.equal("Learn Solidity");
    expect(tasks[0].completed).to.equal(false);
  });

  it("Should toggle task completion", async function () {
    await todoList.createTask("Learn Solidity");
     await todoList.toggleTask(0);
    const tasks = await todoList.getTasks();
    expect(tasks[0].completed).to.equal(true);

  })
})

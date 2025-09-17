const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying TodoList contract...");
  
  const TodoList = await ethers.getContractFactory("ToDo");
  console.log("Contract factory created");
  
  const todoList = await TodoList.deploy();
  console.log("Deployment transaction sent");
  
  await todoList.waitForDeployment();
  console.log("Deployment confirmed");
  
  const address = await todoList.getAddress();
  console.log("TodoList deployed to:", address);//0xC244d92B2bdEE4f755734C601C156D9B67774ec3
  console.log("Save this address for your frontend!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
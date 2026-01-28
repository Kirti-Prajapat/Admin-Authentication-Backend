const express = require("express")
require("./Db/connection")
const cors = require("cors")

const server = express();


server.use(express.json());
server.use(cors());

server.use("/admin/api", require("./Route/adminRoute"))

server.listen(5400,()=>{
    console.log("http://localhost:5400");
});


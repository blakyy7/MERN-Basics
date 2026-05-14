const mangoose = require('mongoose');
mangoose.connect('mongodb://christy:christy77@ac-ws1h9rn-shard-00-00.xxsh4ks.mongodb.net:27017,ac-ws1h9rn-shard-00-01.xxsh4ks.mongodb.net:27017,ac-ws1h9rn-shard-00-02.xxsh4ks.mongodb.net:27017/productDB?ssl=true&replicaSet=atlas-11snxf-shard-0&authSource=admin&appName=Cluster0').
then(
    (res)=>{console.log("connection successful")},
)
.catch(
    (err)=>{console.log("connection failed")}
)
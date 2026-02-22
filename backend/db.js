const mysql=require('mysql2')

const db=mysql.createConnection({
    host:'localhost',
    password:'svk@123',
    user:'root',
    database:'proj1'
})
db.connect(error=>{
    if(error) console.log(error)
        else console.log('connected')
})
 module.exports=db; 